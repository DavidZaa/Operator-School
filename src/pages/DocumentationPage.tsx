import { courses, lessons, projects } from "@/data/curriculum";

export function DocumentationPage() {
  return (
    <section className="docs-page">
      <header className="page-header">
        <p className="eyebrow">Documentation</p>
        <h1>Product, architecture, curriculum, and setup notes.</h1>
        <p>
          The repo includes a full README plus docs for architecture, schema, setup, curriculum sources, and YC positioning. This page mirrors the core operator-facing documentation.
        </p>
      </header>
      <article className="panel">
        <h2>How the MVP works</h2>
        <ol className="roadmap-list">
          <li>User signs up or uses the demo account.</li>
          <li>Diagnostic captures role, goal, technical level, tools, pain points, hours, and team size.</li>
          <li>Recommendation engine generates track, lessons, projects, readiness score, and first-week plan.</li>
          <li>Learner takes lessons and completes a Project Lab deliverable.</li>
          <li>Grading engine scores against a rubric and creates a portfolio artifact.</li>
          <li>Team and admin dashboards convert learner work into adoption analytics.</li>
        </ol>
      </article>
      <div className="section-grid three">
        <DocStat label="Courses" value={courses.length} />
        <DocStat label="Lessons" value={lessons.length} />
        <DocStat label="Projects" value={projects.length} />
      </div>
      <article className="panel">
        <h2>Technical features</h2>
        <ul className="check-list vertical">
          <li>React + Vite full-stack web app with native Node API.</li>
          <li>SQLite-backed schema using Node's built-in sqlite module.</li>
          <li>Authentication, sessions, user roles, plan tiers, diagnostics, submissions, and portfolio artifacts.</li>
          <li>Shared TypeScript diagnostic, recommendation, and grading engines.</li>
          <li>Seed curriculum and project rubrics based on the attached AI training PDFs.</li>
          <li>Vitest coverage for recommendation, grading, and progress behavior.</li>
        </ul>
      </article>
    </section>
  );
}

function DocStat({ label, value }: { label: string; value: number }) {
  return (
    <article className="stat-card">
      <strong>{value}</strong>
      <span>{label}</span>
    </article>
  );
}
