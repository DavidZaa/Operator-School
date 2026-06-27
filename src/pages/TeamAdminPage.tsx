import { BarChart3, BriefcaseBusiness, UsersRound } from "lucide-react";

import { loadPortfolio } from "@/lib/localState";

export function TeamAdminPage() {
  const portfolio = loadPortfolio();
  const submitted = portfolio.length;
  const averageScore =
    portfolio.length === 0 ? 0 : Math.round(portfolio.reduce((sum, artifact) => sum + artifact.score, 0) / portfolio.length);

  return (
    <section className="page-stack">
      <header className="page-header">
        <p className="eyebrow">Team admin dashboard</p>
        <h1>Train employees, track adoption, and identify deployable workflows.</h1>
        <p>
          Team admins need more than course completion. They need proof of behavior change: projects submitted, artifacts shipped, score movement, and workflow deployment opportunities.
        </p>
      </header>
      <div className="section-grid four">
        <TeamMetric icon={<UsersRound />} label="Seats" value="25" />
        <TeamMetric icon={<BriefcaseBusiness />} label="Submitted projects" value={String(submitted)} />
        <TeamMetric icon={<BarChart3 />} label="Average score" value={`${averageScore}/100`} />
        <TeamMetric icon={<BriefcaseBusiness />} label="Deployable workflows" value={String(portfolio.filter((artifact) => artifact.score >= 78).length)} />
      </div>
      <div className="split-layout">
        <article className="panel">
          <h2>Team analytics</h2>
          <div className="analytics-table">
            <div>
              <span>Sales</span>
              <strong>72% active</strong>
              <small>Best project: sales email generator</small>
            </div>
            <div>
              <span>Support</span>
              <strong>64% active</strong>
              <small>Best project: customer support automation</small>
            </div>
            <div>
              <span>Operations</span>
              <strong>81% active</strong>
              <small>Best project: SOP operating pack</small>
            </div>
          </div>
        </article>
        <article className="panel">
          <h2>Manager actions</h2>
          <ul className="check-list vertical">
            <li>Assign one role-based project per department.</li>
            <li>Review artifacts above 78 as workflow deployment candidates.</li>
            <li>Coach learners below 62 on source grounding and verification.</li>
            <li>Export portfolio artifacts into the company's AI playbook.</li>
          </ul>
        </article>
      </div>
    </section>
  );
}

function TeamMetric({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <article className="stat-card">
      <span className="card-icon">{icon}</span>
      <strong>{value}</strong>
      <span>{label}</span>
    </article>
  );
}
