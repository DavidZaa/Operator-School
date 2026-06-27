import { describe, expect, it } from "vitest";

import { computeCompletionRate } from "@/lib/progress";

describe("computeCompletionRate", () => {
  it("computes a rounded completion rate", () => {
    expect(computeCompletionRate(2, 3)).toBe(67);
  });

  it("does not divide by zero", () => {
    expect(computeCompletionRate(2, 0)).toBe(0);
  });
});
