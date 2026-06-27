import { randomUUID, scryptSync, timingSafeEqual } from "node:crypto";
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { DatabaseSync } from "node:sqlite";

import { courses, lessons, projects } from "../src/data/curriculum";
import { gradeSubmission } from "../src/lib/grading";
import type { DiagnosticInput, DiagnosticResult, GradingResult, PlanTier, SubmissionInput, User, UserRole } from "../src/domain/schemas";

const rootDir = dirname(dirname(fileURLToPath(import.meta.url)));
const dataDir = join(rootDir, "data");
const databasePath = join(dataDir, "ai-operator-school.sqlite");

export type SessionUser = User & {
  createdAt: string;
};

type StoredUserRow = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  plan: PlanTier;
  team_id: string | null;
  password_hash: string;
  created_at: string;
};

type StoredPortfolioRow = {
  id: string;
  user_id: string;
  project_id: string;
  title: string;
  summary: string;
  score: number;
  created_at: string;
};

export function openDatabase() {
  mkdirSync(dataDir, { recursive: true });
  const database = new DatabaseSync(databasePath);
  createSchema(database);
  seedDatabase(database);
  return database;
}

export function createUser(
  database: DatabaseSync,
  input: { name: string; email: string; password: string; role: UserRole; plan?: PlanTier; teamId?: string },
): SessionUser {
  const id = randomUUID();
  const createdAt = new Date().toISOString();
  const plan = input.plan ?? "free";
  const passwordHash = hashPassword(input.password);

  database
    .prepare(
      "INSERT INTO users (id, name, email, role, plan, team_id, password_hash, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
    )
    .run(id, input.name, input.email.toLowerCase(), input.role, plan, input.teamId ?? null, passwordHash, createdAt);

  return {
    id,
    name: input.name,
    email: input.email.toLowerCase(),
    role: input.role,
    plan,
    teamId: input.teamId,
    createdAt,
  };
}

export function authenticateUser(database: DatabaseSync, email: string, password: string): SessionUser | null {
  const row = database.prepare("SELECT * FROM users WHERE email = ?").get(email.toLowerCase()) as StoredUserRow | undefined;

  if (row === undefined || !verifyPassword(password, row.password_hash)) {
    return null;
  }

  return rowToUser(row);
}

export function createSession(database: DatabaseSync, userId: string): string {
  const token = randomUUID();
  const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 30).toISOString();
  database.prepare("INSERT INTO sessions (token, user_id, expires_at) VALUES (?, ?, ?)").run(token, userId, expiresAt);
  return token;
}

export function getUserBySession(database: DatabaseSync, token: string | undefined): SessionUser | null {
  if (token === undefined) {
    return null;
  }

  const row = database
    .prepare(
      "SELECT users.* FROM sessions JOIN users ON users.id = sessions.user_id WHERE sessions.token = ? AND sessions.expires_at > datetime('now')",
    )
    .get(token) as StoredUserRow | undefined;

  return row === undefined ? null : rowToUser(row);
}

export function saveDiagnostic(
  database: DatabaseSync,
  userId: string,
  input: DiagnosticInput,
  result: DiagnosticResult,
) {
  database
    .prepare("INSERT INTO diagnostics (id, user_id, input_json, result_json, created_at) VALUES (?, ?, ?, ?, ?)")
    .run(randomUUID(), userId, JSON.stringify(input), JSON.stringify(result), new Date().toISOString());
}

export function saveSubmission(database: DatabaseSync, submission: SubmissionInput): GradingResult {
  const grading = gradeSubmission(submission);
  const now = new Date().toISOString();
  const submissionId = randomUUID();
  const artifactId = randomUUID();

  database
    .prepare(
      "INSERT INTO submissions (id, user_id, project_id, title, body, artifact_url, score, feedback_json, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
    )
    .run(
      submissionId,
      submission.userId,
      submission.projectId,
      submission.title,
      submission.body,
      submission.artifactUrl ?? null,
      grading.score,
      JSON.stringify(grading),
      now,
    );

  database
    .prepare(
      "INSERT INTO portfolio_artifacts (id, user_id, project_id, title, summary, score, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)",
    )
    .run(artifactId, submission.userId, submission.projectId, submission.title, grading.portfolioSummary, grading.score, now);

  return grading;
}

export function getPortfolio(database: DatabaseSync, userId: string) {
  return database
    .prepare("SELECT * FROM portfolio_artifacts WHERE user_id = ? ORDER BY created_at DESC")
    .all(userId)
    .map((row) => {
      const artifact = row as StoredPortfolioRow;
      return {
        id: artifact.id,
        userId: artifact.user_id,
        projectId: artifact.project_id,
        title: artifact.title,
        summary: artifact.summary,
        score: artifact.score,
        createdAt: artifact.created_at,
      };
    });
}

export function getLatestDiagnostic(database: DatabaseSync, userId: string): DiagnosticResult | null {
  const row = database
    .prepare("SELECT result_json FROM diagnostics WHERE user_id = ? ORDER BY created_at DESC LIMIT 1")
    .get(userId);

  if (row === undefined) {
    return null;
  }

  const resultJson = row.result_json;
  return typeof resultJson === "string" ? (JSON.parse(resultJson) as DiagnosticResult) : null;
}

export function getTeamAnalytics(database: DatabaseSync) {
  const usersCount = database.prepare("SELECT COUNT(*) as count FROM users").get()?.count;
  const submissionsCount = database.prepare("SELECT COUNT(*) as count FROM submissions").get()?.count;
  const averageScore = database.prepare("SELECT AVG(score) as average FROM submissions").get()?.average;
  const activeTeams = database.prepare("SELECT COUNT(*) as count FROM teams").get()?.count;

  return {
    usersCount: numberFromUnknown(usersCount),
    submissionsCount: numberFromUnknown(submissionsCount),
    averageScore: Math.round(numberFromUnknown(averageScore)),
    activeTeams: numberFromUnknown(activeTeams),
    adoptionRisks: [
      "Learners without a submitted project are at risk of passive-course behavior.",
      "Teams need manager review rituals after the first graded workflow.",
      "Enterprise expansion should prioritize custom rubrics for high-frequency workflows.",
    ],
  };
}

export function getCatalog() {
  return { courses, lessons, projects };
}

function createSchema(database: DatabaseSync) {
  database.exec(`
    CREATE TABLE IF NOT EXISTS teams (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      seats INTEGER NOT NULL,
      plan TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      role TEXT NOT NULL,
      plan TEXT NOT NULL,
      team_id TEXT,
      password_hash TEXT NOT NULL,
      created_at TEXT NOT NULL,
      FOREIGN KEY (team_id) REFERENCES teams(id)
    );

    CREATE TABLE IF NOT EXISTS sessions (
      token TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      expires_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id)
    );

    CREATE TABLE IF NOT EXISTS diagnostics (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      input_json TEXT NOT NULL,
      result_json TEXT NOT NULL,
      created_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id)
    );

    CREATE TABLE IF NOT EXISTS submissions (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      project_id TEXT NOT NULL,
      title TEXT NOT NULL,
      body TEXT NOT NULL,
      artifact_url TEXT,
      score INTEGER NOT NULL,
      feedback_json TEXT NOT NULL,
      created_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id)
    );

    CREATE TABLE IF NOT EXISTS portfolio_artifacts (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      project_id TEXT NOT NULL,
      title TEXT NOT NULL,
      summary TEXT NOT NULL,
      score INTEGER NOT NULL,
      created_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id)
    );

    CREATE TABLE IF NOT EXISTS subscriptions (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      tier TEXT NOT NULL,
      status TEXT NOT NULL,
      checkout_ready INTEGER NOT NULL,
      created_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id)
    );
  `);
}

function seedDatabase(database: DatabaseSync) {
  const teamRow = database.prepare("SELECT id FROM teams LIMIT 1").get();

  if (teamRow === undefined) {
    const teamId = "team_operator_hq";
    database
      .prepare("INSERT INTO teams (id, name, seats, plan, created_at) VALUES (?, ?, ?, ?, ?)")
      .run(teamId, "Operator HQ Pilot", 25, "team", new Date().toISOString());
  }

  const userRow = database.prepare("SELECT id FROM users WHERE email = ?").get("demo@aioperatorschool.com");

  if (userRow === undefined) {
    createUser(database, {
      name: "Demo Operator",
      email: "demo@aioperatorschool.com",
      password: "operator123",
      role: "team_admin",
      plan: "team",
      teamId: "team_operator_hq",
    });
  }
}

function hashPassword(password: string): string {
  const salt = randomUUID();
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

function verifyPassword(password: string, storedHash: string): boolean {
  const [salt, hash] = storedHash.split(":");

  if (salt === undefined || hash === undefined) {
    return false;
  }

  const attempted = scryptSync(password, salt, 64);
  const stored = Buffer.from(hash, "hex");

  if (attempted.length !== stored.length) {
    return false;
  }

  return timingSafeEqual(attempted, stored);
}

function rowToUser(row: StoredUserRow): SessionUser {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    role: row.role,
    plan: row.plan,
    teamId: row.team_id ?? undefined,
    createdAt: row.created_at,
  };
}

function numberFromUnknown(value: unknown): number {
  return typeof value === "number" && Number.isFinite(value) ? value : 0;
}
