import { ArrowUpRight, CheckCircle2 } from "lucide-react";

const applicationBullets = [
  "Wedge: role-based AI education for normal workers and small businesses.",
  "Expansion: workflow deployment, team analytics, certification, custom curriculum, and enterprise transformation.",
  "Insight: passive courses do not create behavior change; graded workplace artifacts do.",
  "Why now: AI tools are powerful, adoption is chaotic, and companies need employees to become AI-native fast.",
  "Business model: free, pro subscription, paid cohort bootcamps, team seats, enterprise contracts.",
];

export function YCSummaryPage() {
  return (
    <section className="yc-page">
      <header className="page-header">
        <p className="eyebrow">YC application summary</p>
        <h1>The default AI upskilling and implementation platform for the workforce.</h1>
        <p>
          AI Operator School starts as education but compounds into workflow infrastructure: it knows the learner's role, what they built, how good it is, and which workflows are ready to deploy.
        </p>
      </header>
      <div className="yc-grid">
        <article className="panel">
          <h2>What we make</h2>
          <p>
            A structured system that diagnoses what people do, teaches role-relevant AI skills, forces real projects, grades outputs, and leaves users with automations, workflows, documents, and tools they can keep using.
          </p>
        </article>
        <article className="panel">
          <h2>Who needs it</h2>
          <p>
            Students, job seekers, nontechnical professionals, small businesses, and companies buying AI tools without employee behavior change.
          </p>
        </article>
        <article className="panel">
          <h2>Why this can be huge</h2>
          <p>
            The workforce needs a new operating layer between raw AI tools and business results. Training data, project artifacts, scores, and workflow analytics become the map for enterprise AI transformation.
          </p>
        </article>
      </div>
      <article className="panel">
        <h2>Application angle</h2>
        <ul className="check-list vertical">
          {applicationBullets.map((bullet) => (
            <li key={bullet}>
              <CheckCircle2 size={18} />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </article>
      <article className="panel">
        <h2>Early proof loop</h2>
        <div className="workflow-lane large">
          <span>Diagnostic</span>
          <span>Role path</span>
          <span>Project</span>
          <span>AI grading</span>
          <span>Portfolio</span>
          <span>Team analytics</span>
        </div>
        <a className="primary-link compact" href="#/onboarding">
          Run the loop <ArrowUpRight size={16} />
        </a>
      </article>
    </section>
  );
}
