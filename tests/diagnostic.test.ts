import { describe, expect, it } from "vitest";

import { generateDiagnostic } from "@/lib/diagnostic";
import type { DiagnosticInput } from "@/domain/schemas";

describe("generateDiagnostic", () => {
  it("recommends the job seeker track for resume and interview goals", () => {
    const input: DiagnosticInput = {
      role: "job_seeker",
      goal: "Improve my resume and interview workflow",
      jobFunction: "career transition",
      technicalLevel: "beginner",
      weeklyHours: 5,
      targetOutcome: "build a repeatable job application system",
      currentTools: ["ChatGPT"],
      painPoints: ["resume tailoring", "linkedin outreach"],
      teamSize: 1,
    };

    const result = generateDiagnostic(input);

    expect(result.primaryTrackId).toBe("job-seekers");
    expect(result.recommendedProjects).toContain("resume-job-workflow");
    expect(result.readinessScore).toBeGreaterThan(50);
  });

  it("recommends implementation projects for small business operators", () => {
    const input: DiagnosticInput = {
      role: "business_owner",
      goal: "Automate customer support and SOPs",
      jobFunction: "small business operations",
      technicalLevel: "comfortable",
      weeklyHours: 6,
      targetOutcome: "reduce repetitive customer and admin work",
      currentTools: ["ChatGPT", "Zapier"],
      painPoints: ["support", "operations", "sop"],
      teamSize: 8,
    };

    const result = generateDiagnostic(input);

    expect(result.primaryTrackId).toBe("small-business");
    expect(result.recommendedProjects).toContain("customer-support-automation");
    expect(result.firstWeekPlan.length).toBe(5);
  });
});
