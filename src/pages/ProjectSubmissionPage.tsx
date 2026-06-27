import { useState } from "react";

import { projects } from "@/data/curriculum";
import { useAuth } from "@/context/AuthContext";
import { submitProject } from "@/lib/localState";

export function ProjectSubmissionPage() {
  const { user } = useAuth();
  const [projectId, setProjectId] = useState(projects[0]?.id ?? "");
  const [title, setTitle] = useState("My first AI workflow");
  const [body, setBody] = useState(sampleSubmission);
  const project = projects.find((candidate) => candidate.id === projectId) ?? projects[0];

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    submitProject({
      projectId,
      userId: user?.id ?? "demo-local",
      title,
      body,
    });
    window.location.hash = "/feedback";
  }

  return (
    <section className="submission-layout">
      <form className="form-panel wide-form" onSubmit={handleSubmit}>
        <p className="eyebrow">Project submission</p>
        <h1>Submit a real artifact for AI-powered grading.</h1>
        <label>
          Project
          <select onChange={(event) => setProjectId(event.target.value)} value={projectId}>
            {projects.map((candidate) => (
              <option key={candidate.id} value={candidate.id}>
                {candidate.title}
              </option>
            ))}
          </select>
        </label>
        <label>
          Artifact title
          <input onChange={(event) => setTitle(event.target.value)} value={title} />
        </label>
        <label>
          Submission
          <textarea onChange={(event) => setBody(event.target.value)} rows={16} value={body} />
        </label>
        <button className="primary-button wide" type="submit">
          Grade submission
        </button>
      </form>
      {project === undefined ? null : (
        <aside className="starter-panel">
          <p className="eyebrow">Starter template</p>
          <h2>{project.title}</h2>
          <pre>{project.starterTemplate}</pre>
          <h3>Instructions</h3>
          <ol>
            {project.instructions.map((instruction) => (
              <li key={instruction}>{instruction}</li>
            ))}
          </ol>
          <h3>Assistant guidance</h3>
          <ul>
            {project.assistantGuidance.map((guidance) => (
              <li key={guidance}>{guidance}</li>
            ))}
          </ul>
        </aside>
      )}
    </section>
  );
}

const sampleSubmission =
  "Workflow: weekly AI planning assistant. Source material: calendar, goals document, project list, and meeting notes. Template: the assistant asks for priorities, constraints, deadlines, and energy level, then produces a weekly plan, daily triage list, and meeting prep notes. Verification checklist: confirm deadlines against calendar, remove private information before upload, check that every suggested task maps to a goal, and mark uncertain items for human review. Owner: me. Metric: save 90 minutes per week and reduce missed follow-ups. Output: reusable prompt, weekly review checklist, and one completed week.";
