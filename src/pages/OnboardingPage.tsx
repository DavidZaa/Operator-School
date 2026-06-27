import { useState } from "react";

import { roleLabels, trackLabels } from "@/domain/labels";
import type { DiagnosticInput, SkillLevel, UserRole } from "@/domain/schemas";
import { saveDiagnostic } from "@/lib/localState";

const roles = Object.keys(roleLabels) as UserRole[];
const levels: SkillLevel[] = ["beginner", "comfortable", "advanced"];

export function OnboardingPage() {
  const [resultText, setResultText] = useState("Complete the diagnostic to generate your AI roadmap.");
  const [input, setInput] = useState<DiagnosticInput>({
    role: "individual",
    goal: "Use AI to save time and produce better work",
    jobFunction: "operations and knowledge work",
    technicalLevel: "beginner",
    weeklyHours: 4,
    targetOutcome: "build reusable AI workflows",
    currentTools: ["ChatGPT"],
    painPoints: ["too many manual tasks", "unclear prompts"],
    teamSize: 1,
  });

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = saveDiagnostic(input);
    setResultText(`${trackLabels[result.primaryTrackId]} selected. Readiness score: ${result.readinessScore}/100. ${result.summary}`);
    window.location.hash = "/dashboard";
  }

  return (
    <section className="page-stack">
      <header className="page-header">
        <p className="eyebrow">Personalized AI skill diagnosis</p>
        <h1>Tell us what you do. Get a roadmap that points toward real output.</h1>
        <p>{resultText}</p>
      </header>
      <form className="diagnostic-form" onSubmit={handleSubmit}>
        <label>
          User type
          <select onChange={(event) => setInput({ ...input, role: event.target.value as UserRole })} value={input.role}>
            {roles.map((role) => (
              <option key={role} value={role}>
                {roleLabels[role]}
              </option>
            ))}
          </select>
        </label>
        <label>
          Main goal
          <input onChange={(event) => setInput({ ...input, goal: event.target.value })} value={input.goal} />
        </label>
        <label>
          Job or context
          <input onChange={(event) => setInput({ ...input, jobFunction: event.target.value })} value={input.jobFunction} />
        </label>
        <label>
          Technical level
          <select onChange={(event) => setInput({ ...input, technicalLevel: event.target.value as SkillLevel })} value={input.technicalLevel}>
            {levels.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
        </label>
        <label>
          Weekly hours available
          <input min={1} max={25} onChange={(event) => setInput({ ...input, weeklyHours: Number(event.target.value) })} type="number" value={input.weeklyHours} />
        </label>
        <label>
          Target outcome
          <input onChange={(event) => setInput({ ...input, targetOutcome: event.target.value })} value={input.targetOutcome} />
        </label>
        <label>
          Current tools
          <input onChange={(event) => setInput({ ...input, currentTools: splitList(event.target.value) })} value={input.currentTools.join(", ")} />
        </label>
        <label>
          Pain points
          <input onChange={(event) => setInput({ ...input, painPoints: splitList(event.target.value) })} value={input.painPoints.join(", ")} />
        </label>
        <label>
          Team size
          <input min={1} onChange={(event) => setInput({ ...input, teamSize: Number(event.target.value) })} type="number" value={input.teamSize} />
        </label>
        <button className="primary-button wide" type="submit">
          Generate my roadmap
        </button>
      </form>
    </section>
  );
}

function splitList(value: string) {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter((item) => item.length > 0);
}
