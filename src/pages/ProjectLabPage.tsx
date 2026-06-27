import { Clock, FileCheck2 } from "lucide-react";

import { projects } from "@/data/curriculum";
import { trackLabels } from "@/domain/labels";

export function ProjectLabPage() {
  return (
    <section className="page-stack">
      <header className="page-header">
        <p className="eyebrow">Project Lab</p>
        <h1>Real deliverables, rubrics, feedback, scores, and portfolio artifacts.</h1>
        <p>
          The product is built around implementation. Every project leaves the learner with an AI workflow, document, automation, assistant, or operating asset they can keep using.
        </p>
      </header>
      <div className="project-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.id}>
            <div className="project-card-header">
              <FileCheck2 size={22} />
              <span>{project.difficulty}</span>
            </div>
            <h2>{project.title}</h2>
            <p>{project.businessValue}</p>
            <div className="tag-row">
              {project.trackIds.slice(0, 3).map((trackId) => (
                <span key={trackId}>{trackLabels[trackId]}</span>
              ))}
            </div>
            <small className="time-row">
              <Clock size={14} /> {project.estimatedHours} hours
            </small>
            <details>
              <summary>Rubric</summary>
              <ul>
                {project.rubric.map((item) => (
                  <li key={item.criterion}>
                    {item.criterion}: {item.weight} pts
                  </li>
                ))}
              </ul>
            </details>
            <a className="primary-link compact" href="#/submit">
              Submit artifact
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
