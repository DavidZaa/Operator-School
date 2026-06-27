import { courses, lessons, projects } from "@/data/curriculum";

export function AdminPage() {
  return (
    <section className="page-stack">
      <header className="page-header">
        <p className="eyebrow">Instructor/admin dashboard</p>
        <h1>Manage curriculum, project rubrics, cohorts, and enterprise variants.</h1>
        <p>
          This admin view gives instructors the content operations layer needed to turn a curriculum into a managed implementation product.
        </p>
      </header>
      <div className="section-grid four">
        <AdminMetric label="Courses" value={String(courses.length)} />
        <AdminMetric label="Lessons" value={String(lessons.length)} />
        <AdminMetric label="Projects" value={String(projects.length)} />
        <AdminMetric label="Rubric criteria" value={String(projects.reduce((sum, project) => sum + project.rubric.length, 0))} />
      </div>
      <div className="split-layout">
        <article className="panel">
          <h2>Content management</h2>
          <div className="analytics-table">
            {courses.map((course) => (
              <div key={course.id}>
                <span>{course.title}</span>
                <strong>{course.lessonIds.length} lessons</strong>
                <small>{course.outcomes[0]}</small>
              </div>
            ))}
          </div>
        </article>
        <article className="panel">
          <h2>Instructor review queue</h2>
          <ul className="check-list vertical">
            <li>Approve exemplar submissions for the portfolio gallery.</li>
            <li>Create cohort pacing from diagnostic clusters.</li>
            <li>Convert repeated feedback gaps into mini-lessons.</li>
            <li>Author private enterprise rubrics for regulated workflows.</li>
          </ul>
        </article>
      </div>
    </section>
  );
}

function AdminMetric({ label, value }: { label: string; value: string }) {
  return (
    <article className="stat-card">
      <strong>{value}</strong>
      <span>{label}</span>
    </article>
  );
}
