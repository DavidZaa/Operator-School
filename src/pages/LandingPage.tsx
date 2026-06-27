import { ArrowRight, BadgeCheck, Building2, GraduationCap, LineChart, Workflow } from "lucide-react";

const customerSegments = [
  "Students who want AI job skills",
  "Small businesses that need productivity without consultants",
  "Companies that need employees trained fast",
  "Professionals who want to become AI-native workers",
];

export function LandingPage() {
  return (
    <section className="landing-page">
      <div className="hero-band">
        <div className="hero-copy">
          <p className="eyebrow">Education plus implementation</p>
          <h1>AI training that turns employees into AI operators.</h1>
          <p className="hero-subtitle">
            Most AI courses teach concepts. AI Operator School teaches people how to use AI to produce measurable work output.
          </p>
          <div className="hero-actions">
            <a className="primary-link" href="#/onboarding">
              Start diagnostic <ArrowRight size={18} />
            </a>
            <a className="secondary-link" href="#/projects">
              Explore Project Lab
            </a>
          </div>
        </div>
        <div className="operator-board" aria-label="Product preview">
          <div className="board-header">
            <span>Operator readiness</span>
            <strong>82%</strong>
          </div>
          <div className="workflow-lane">
            <span>Diagnose role</span>
            <span>Learn skill</span>
            <span>Build workflow</span>
            <span>Get graded</span>
          </div>
          <div className="board-grid">
            <Metric label="Projects submitted" value="1,284" />
            <Metric label="Avg. score lift" value="+23 pts" />
            <Metric label="Hours saved logged" value="9,700" />
            <Metric label="Team adoption" value="68%" />
          </div>
        </div>
      </div>
      <div className="section-grid four">
        <ValueCard icon={<GraduationCap />} title="Role-based learning" text="Students, job seekers, office workers, founders, marketers, researchers, engineers, and beginners get different paths." />
        <ValueCard icon={<Workflow />} title="Project Lab" text="Every learner builds usable workflows, documents, automations, prompts, assistants, SOPs, and business artifacts." />
        <ValueCard icon={<BadgeCheck />} title="AI grading" text="Submissions are scored against rubrics with concrete feedback and portfolio-ready summaries." />
        <ValueCard icon={<Building2 />} title="Team analytics" text="Managers see adoption, completion, score trends, risk areas, and workflow deployment opportunities." />
      </div>
      <section className="full-band">
        <div>
          <p className="eyebrow">Why now</p>
          <h2>AI adoption is chaotic because people were given tools, not operating systems.</h2>
        </div>
        <p>
          Companies are buying AI tools faster than employees are changing behavior. The missing layer is a structured system that diagnoses work, teaches the relevant AI skill, requires real deliverables, grades output, and leaves behind reusable workflow assets.
        </p>
      </section>
      <div className="split-layout">
        <div>
          <p className="eyebrow">Target customers</p>
          <h2>A wedge into workforce AI transformation.</h2>
          <p>
            The first product is education. The expansion path is workflow deployment, certification, team analytics, custom curriculum, and enterprise AI transformation.
          </p>
        </div>
        <ul className="check-list">
          {customerSegments.map((segment) => (
            <li key={segment}>
              <LineChart size={18} />
              <span>{segment}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="metric-tile">
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  );
}

function ValueCard({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <article className="value-card">
      <span className="card-icon">{icon}</span>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}
