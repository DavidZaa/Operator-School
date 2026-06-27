import { ArrowRight, BadgeCheck, BookOpen, BriefcaseBusiness, Clock, Target } from "lucide-react";

import { courses, lessons, projects } from "@/data/curriculum";
import { trackLabels } from "@/domain/labels";
import { loadDiagnostic, loadPortfolio } from "@/lib/localState";
import { computeCompletionRate } from "@/lib/progress";

export function DashboardPage() {
  const diagnostic = loadDiagnostic();
  const portfolio = loadPortfolio();
  const primaryTrack = diagnostic?.primaryTrackId ?? "beginners";
  const recommendedLessons = diagnostic?.recommendedLessonIds ?? ["ai-history-wave", "ai-ml-dl-llm-map", "prompting-operator"];
  const recommendedProjects = diagnostic?.recommendedProjects ?? ["personal-productivity", "research-assistant"];
  const completionRate = computeCompletionRate(portfolio.length, Math.max(recommendedProjects.length, 1));

  return (
    <section className="page-stack">
      <header className="dashboard-hero">
        <div>
          <p className="eyebrow">Personalized dashboard</p>
          <h1>{trackLabels[primaryTrack]}</h1>
          <p>{diagnostic?.summary ?? "Run the diagnostic to personalize this workspace. The default path starts with foundations, prompting, and a productivity project."}</p>
        </div>
        <div className="score-ring">
          <strong>{diagnostic?.readinessScore ?? 42}</strong>
          <span>readiness</span>
        </div>
      </header>
      <div className="section-grid four">
        <Stat icon={<BookOpen />} label="Lessons" value={`${recommendedLessons.length}/${lessons.length}`} />
        <Stat icon={<BriefcaseBusiness />} label="Projects" value={`${portfolio.length}/${projects.length}`} />
        <Stat icon={<BadgeCheck />} label="Completion" value={`${completionRate}%`} />
        <Stat icon={<Target />} label="Track courses" value={`${courses.filter((course) => course.trackIds.includes(primaryTrack)).length}`} />
      </div>
      <div className="split-layout">
        <article className="panel">
          <div className="panel-header">
            <h2>First-week roadmap</h2>
            <a href="#/lesson">Open lesson</a>
          </div>
          <ol className="roadmap-list">
            {(diagnostic?.firstWeekPlan ?? defaultWeekPlan).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </article>
        <article className="panel">
          <div className="panel-header">
            <h2>Recommended projects</h2>
            <a href="#/projects">Project Lab</a>
          </div>
          <div className="compact-list">
            {recommendedProjects.map((projectId) => {
              const project = projects.find((candidate) => candidate.id === projectId);
              return project === undefined ? null : (
                <a className="compact-row" href="#/submit" key={project.id}>
                  <span>{project.title}</span>
                  <small>
                    <Clock size={14} /> {project.estimatedHours}h
                  </small>
                  <ArrowRight size={16} />
                </a>
              );
            })}
          </div>
        </article>
      </div>
    </section>
  );
}

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <article className="stat-card">
      <span className="card-icon">{icon}</span>
      <strong>{value}</strong>
      <span>{label}</span>
    </article>
  );
}

const defaultWeekPlan = [
  "Day 1: Complete AI history and map one workplace AI opportunity.",
  "Day 2: Learn prompting fundamentals and create one reusable template.",
  "Day 3: Start a personal productivity or research assistant project.",
  "Day 4: Submit the first artifact and review feedback.",
  "Day 5: Add the revised workflow to your portfolio.",
];
