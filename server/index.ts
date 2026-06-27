import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { URL } from "node:url";
import { z } from "zod";

import {
  authenticateUser,
  createSession,
  createUser,
  getCatalog,
  getLatestDiagnostic,
  getPortfolio,
  getTeamAnalytics,
  getUserBySession,
  openDatabase,
  saveDiagnostic,
  saveSubmission,
  type SessionUser,
} from "./database";
import { DiagnosticInputSchema, SubmissionInputSchema, UserRoleSchema } from "../src/domain/schemas";
import { generateDiagnostic } from "../src/lib/diagnostic";

const SignupSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
  role: UserRoleSchema,
});

const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

const database = openDatabase();
const port = Number(process.env.PORT ?? 8787);

const server = createServer(async (request, response) => {
  try {
    await routeRequest(request, response);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown server error";
    const statusCode = error instanceof HttpError ? error.statusCode : 500;
    sendJson(response, statusCode, { error: message });
  }
});

server.listen(port, () => {
  console.log(`AI Operator School API listening on http://localhost:${port}`);
});

async function routeRequest(request: IncomingMessage, response: ServerResponse) {
  const requestUrl = new URL(request.url ?? "/", `http://${request.headers.host ?? "localhost"}`);

  if (request.method === "GET" && requestUrl.pathname === "/api/health") {
    sendJson(response, 200, { status: "ok", product: "AI Operator School" });
    return;
  }

  if (request.method === "GET" && requestUrl.pathname === "/api/catalog") {
    sendJson(response, 200, getCatalog());
    return;
  }

  if (request.method === "POST" && requestUrl.pathname === "/api/auth/signup") {
    const body = SignupSchema.parse(await readJson(request));
    const user = createUser(database, body);
    const token = createSession(database, user.id);
    setSessionCookie(response, token);
    sendJson(response, 201, { user });
    return;
  }

  if (request.method === "POST" && requestUrl.pathname === "/api/auth/login") {
    const body = LoginSchema.parse(await readJson(request));
    const user = authenticateUser(database, body.email, body.password);

    if (user === null) {
      sendJson(response, 401, { error: "Invalid email or password" });
      return;
    }

    const token = createSession(database, user.id);
    setSessionCookie(response, token);
    sendJson(response, 200, { user });
    return;
  }

  if (request.method === "GET" && requestUrl.pathname === "/api/me") {
    const user = requireUser(request);
    sendJson(response, 200, {
      user,
      diagnostic: getLatestDiagnostic(database, user.id),
      portfolio: getPortfolio(database, user.id),
    });
    return;
  }

  if (request.method === "POST" && requestUrl.pathname === "/api/diagnostic") {
    const user = requireUser(request);
    const input = DiagnosticInputSchema.parse(await readJson(request));
    const result = generateDiagnostic(input);
    saveDiagnostic(database, user.id, input, result);
    sendJson(response, 200, { result });
    return;
  }

  if (request.method === "POST" && requestUrl.pathname === "/api/submissions") {
    const user = requireUser(request);
    const body = objectFromUnknown(await readJson(request));
    const input = SubmissionInputSchema.parse({ ...body, userId: user.id });
    const grading = saveSubmission(database, input);
    sendJson(response, 201, { grading, portfolio: getPortfolio(database, user.id) });
    return;
  }

  if (request.method === "GET" && requestUrl.pathname === "/api/portfolio") {
    const user = requireUser(request);
    sendJson(response, 200, { portfolio: getPortfolio(database, user.id) });
    return;
  }

  if (request.method === "GET" && requestUrl.pathname === "/api/team/analytics") {
    requireUser(request);
    sendJson(response, 200, getTeamAnalytics(database));
    return;
  }

  if (request.method === "GET" && requestUrl.pathname === "/api/admin/overview") {
    requireUser(request);
    sendJson(response, 200, {
      catalog: getCatalog(),
      analytics: getTeamAnalytics(database),
      contentOps: [
        "Review low-scoring submissions for missing source grounding.",
        "Promote project artifacts above 85 into exemplar library.",
        "Create enterprise variants for customer support, SOP, and sales workflows.",
      ],
    });
    return;
  }

  if (request.method === "POST" && requestUrl.pathname === "/api/tutor") {
    requireUser(request);
    const body = z.object({ question: z.string().min(3), context: z.string().optional() }).parse(await readJson(request));
    sendJson(response, 200, {
      answer: buildTutorAnswer(body.question, body.context),
    });
    return;
  }

  sendJson(response, 404, { error: "Route not found" });
}

function requireUser(request: IncomingMessage): SessionUser {
  const token = parseCookies(request.headers.cookie ?? "").aos_session;
  const user = getUserBySession(database, token);

  if (user === null) {
    throw new HttpError(401, "Authentication required");
  }

  return user;
}

function buildTutorAnswer(question: string, context: string | undefined): string {
  const contextLine = context === undefined || context.trim() === "" ? "your current project" : context;
  return `Operator guidance for "${question}": start by naming the workflow, source material, output format, verification checklist, and success metric. For ${contextLine}, keep the first version narrow enough to test in one work session, then revise after a graded artifact.`;
}

async function readJson(request: IncomingMessage): Promise<unknown> {
  const chunks: Buffer[] = [];

  for await (const chunk of request) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }

  if (chunks.length === 0) {
    return {};
  }

  return JSON.parse(Buffer.concat(chunks).toString("utf8")) as unknown;
}

function sendJson(response: ServerResponse, statusCode: number, payload: unknown) {
  response.writeHead(statusCode, {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "http://localhost:3000",
    "Access-Control-Allow-Credentials": "true",
  });
  response.end(JSON.stringify(payload));
}

function setSessionCookie(response: ServerResponse, token: string) {
  response.setHeader("Set-Cookie", `aos_session=${token}; HttpOnly; SameSite=Lax; Path=/; Max-Age=2592000`);
}

function parseCookies(cookieHeader: string): Record<string, string> {
  return cookieHeader.split(";").reduce<Record<string, string>>((cookies, pair) => {
    const [rawKey, rawValue] = pair.trim().split("=");

    if (rawKey !== undefined && rawValue !== undefined && rawKey !== "") {
      cookies[rawKey] = decodeURIComponent(rawValue);
    }

    return cookies;
  }, {});
}

function objectFromUnknown(value: unknown): Record<string, unknown> {
  if (typeof value === "object" && value !== null && !Array.isArray(value)) {
    return value as Record<string, unknown>;
  }

  return {};
}

class HttpError extends Error {
  readonly statusCode: number;

  constructor(statusCode: number, message: string) {
    super(message);
    this.statusCode = statusCode;
  }
}
