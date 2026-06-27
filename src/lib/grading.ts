import { projects } from "../data/curriculum";
import type { GradingResult, Project, SubmissionInput } from "../domain/schemas";

const strongSignals = [
  "source",
  "verify",
  "checklist",
  "workflow",
  "template",
  "metric",
  "owner",
  "escalation",
  "privacy",
  "rubric",
  "example",
  "output",
];

const weakSignals = ["todo", "later", "maybe", "generic", "placeholder", "not sure"];

export function gradeSubmission(submission: SubmissionInput): GradingResult {
  const project = projects.find((candidate) => candidate.id === submission.projectId);

  if (project === undefined) {
    return {
      score: 0,
      level: "needs_work",
      strengths: [],
      improvements: ["Project was not found. Choose a valid Project Lab assignment."],
      rubricScores: [],
      portfolioSummary: "No portfolio artifact created.",
    };
  }

  const normalizedBody = submission.body.toLowerCase();
  const bodyLengthScore = Math.min(Math.floor(submission.body.length / 35), 20);
  const signalScore = strongSignals.reduce((score, signal) => {
    return normalizedBody.includes(signal) ? score + 4 : score;
  }, 0);
  const weakPenalty = weakSignals.reduce((penalty, signal) => {
    return normalizedBody.includes(signal) ? penalty + 5 : penalty;
  }, 0);

  const rubricScores = project.rubric.map((rubricItem) => {
    const criterionSignal = rubricItem.criterion.toLowerCase().split(" ")[0] ?? "";
    const criterionBonus = normalizedBody.includes(criterionSignal) ? 7 : 0;
    const earned = Math.max(
      Math.min(Math.round(rubricItem.weight * 0.58 + bodyLengthScore * 0.25 + signalScore * 0.12 + criterionBonus - weakPenalty * 0.08), rubricItem.weight),
      0,
    );

    return {
      criterion: rubricItem.criterion,
      earned,
      possible: rubricItem.weight,
      note: buildRubricNote(project, rubricItem.criterion, earned, rubricItem.weight),
    };
  });

  const totalPossible = project.rubric.reduce((sum, item) => sum + item.weight, 0);
  const totalEarned = rubricScores.reduce((sum, item) => sum + item.earned, 0);
  const score = Math.min(Math.round((totalEarned / totalPossible) * 100), 100);

  return {
    score,
    level: scoreToLevel(score),
    strengths: buildStrengths(normalizedBody, project),
    improvements: buildImprovements(normalizedBody, score),
    rubricScores,
    portfolioSummary: buildPortfolioSummary(submission, project, score),
  };
}

function buildRubricNote(project: Project, criterion: string, earned: number, possible: number): string {
  if (earned / possible >= 0.8) {
    return `${criterion} is strong enough for the ${project.portfolioArtifact} portfolio artifact.`;
  }

  if (earned / possible >= 0.55) {
    return `${criterion} is present, but it needs sharper evidence, examples, or operating detail.`;
  }

  return `${criterion} needs a concrete workflow element before this can be considered operator-ready.`;
}

function scoreToLevel(score: number): GradingResult["level"] {
  if (score >= 90) {
    return "exceptional";
  }

  if (score >= 78) {
    return "operator_ready";
  }

  if (score >= 62) {
    return "solid";
  }

  return "needs_work";
}

function buildStrengths(normalizedBody: string, project: Project): string[] {
  const strengths = [
    `Submission is aligned to the "${project.title}" deliverable.`,
    "Includes enough material for rubric-based feedback.",
  ];

  if (normalizedBody.includes("metric") || normalizedBody.includes("time")) {
    strengths.push("Connects the workflow to measurable business or productivity value.");
  }

  if (normalizedBody.includes("verify") || normalizedBody.includes("checklist")) {
    strengths.push("Includes verification behavior, which is essential for trusted AI output.");
  }

  return strengths;
}

function buildImprovements(normalizedBody: string, score: number): string[] {
  const improvements: string[] = [];

  if (!normalizedBody.includes("source")) {
    improvements.push("Name the source-of-truth material the workflow should use.");
  }

  if (!normalizedBody.includes("metric")) {
    improvements.push("Add one measurable success metric such as minutes saved, response quality, or conversion rate.");
  }

  if (!normalizedBody.includes("checklist") && !normalizedBody.includes("verify")) {
    improvements.push("Add a verification checklist before the output is used in real work.");
  }

  if (!normalizedBody.includes("owner") && !normalizedBody.includes("escalation")) {
    improvements.push("Define who owns review, escalation, and updates when the AI is uncertain.");
  }

  if (score >= 85) {
    improvements.push("Package this as a reusable SOP or template so another person can run it.");
  }

  return improvements;
}

function buildPortfolioSummary(submission: SubmissionInput, project: Project, score: number): string {
  return `${submission.title} is a ${project.portfolioArtifact.toLowerCase()} scored at ${score}/100, demonstrating practical AI workflow design for ${project.trackIds.join(", ")}.`;
}
