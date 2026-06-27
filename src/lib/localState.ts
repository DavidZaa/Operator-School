import { DiagnosticInputSchema, type DiagnosticInput, type DiagnosticResult, type GradingResult, type PortfolioArtifact } from "@/domain/schemas";
import { generateDiagnostic } from "@/lib/diagnostic";
import { gradeSubmission } from "@/lib/grading";

const diagnosticKey = "aos_diagnostic";
const portfolioKey = "aos_portfolio";
const feedbackKey = "aos_last_feedback";

export function loadDiagnostic(): DiagnosticResult | null {
  const stored = window.localStorage.getItem(diagnosticKey);
  return stored === null ? null : (JSON.parse(stored) as DiagnosticResult);
}

export function saveDiagnostic(input: DiagnosticInput): DiagnosticResult {
  const parsed = DiagnosticInputSchema.parse(input);
  const result = generateDiagnostic(parsed);
  window.localStorage.setItem(diagnosticKey, JSON.stringify(result));
  return result;
}

export function submitProject(input: { projectId: string; userId: string; title: string; body: string }) {
  const grading = gradeSubmission(input);
  const artifact: PortfolioArtifact = {
    id: crypto.randomUUID(),
    userId: input.userId,
    projectId: input.projectId,
    title: input.title,
    summary: grading.portfolioSummary,
    score: grading.score,
    createdAt: new Date().toISOString(),
  };
  const portfolio = loadPortfolio().concat(artifact);
  window.localStorage.setItem(portfolioKey, JSON.stringify(portfolio));
  window.localStorage.setItem(feedbackKey, JSON.stringify(grading));
  return grading;
}

export function loadPortfolio(): PortfolioArtifact[] {
  const stored = window.localStorage.getItem(portfolioKey);
  return stored === null ? [] : (JSON.parse(stored) as PortfolioArtifact[]);
}

export function loadLatestFeedback(): GradingResult | null {
  const stored = window.localStorage.getItem(feedbackKey);
  return stored === null ? null : (JSON.parse(stored) as GradingResult);
}
