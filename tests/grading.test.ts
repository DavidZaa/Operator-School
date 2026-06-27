import { describe, expect, it } from "vitest";

import { gradeSubmission } from "@/lib/grading";

describe("gradeSubmission", () => {
  it("rewards source grounding, metrics, owner, and verification", () => {
    const result = gradeSubmission({
      projectId: "customer-support-automation",
      userId: "user_1",
      title: "Support response assistant",
      body:
        "This workflow uses source policy documents, FAQ source material, a response template, escalation owner, privacy rules, and a verification checklist. The metric is 30 minutes saved per day and higher response quality. Example outputs include support answers and uncertain cases for human review.",
    });

    expect(result.score).toBeGreaterThanOrEqual(70);
    expect(result.strengths.join(" ")).toContain("measurable");
    expect(result.portfolioSummary).toContain("Support response assistant");
  });

  it("returns actionable feedback for unsupported submissions", () => {
    const result = gradeSubmission({
      projectId: "research-assistant",
      userId: "user_1",
      title: "Research helper",
      body:
        "This is a generic assistant idea. Maybe later I will add more details, but for now it can answer research questions and make summaries for people.",
    });

    expect(result.score).toBeLessThan(70);
    expect(result.improvements.length).toBeGreaterThan(1);
  });
});
