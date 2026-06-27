import { BookOpen, Clock, PlayCircle } from "lucide-react";

import { learningCourses } from "@/data/learningCourses";
import { getCourseCompletion, loadLearningProgress, setActiveCourse } from "@/lib/learningProgress";

export function CourseLibraryPage() {
  const progress = loadLearningProgress();

  return (
    <section className="page-stack">
      <header className="page-header">
        <p className="eyebrow">Courses</p>
        <h1>Learn AI by working through modules, practices, and checkpoints.</h1>
        <p>
          Start with foundations, then move into prompting, agents, retrieval, automation, and practical career or business workflows.
        </p>
      </header>
      <div className="course-grid">
        {learningCourses.map((course) => (
          <article className="course-card" key={course.id}>
            <BookOpen size={22} />
            <h2>{course.title}</h2>
            <p>{course.subtitle}</p>
            <div className="tag-row">
              <span>{course.level}</span>
              <span>
                <Clock size={13} /> {course.modules.reduce((sum, module) => sum + module.minutes, 0)} min
              </span>
              <span>{course.modules.length} modules</span>
            </div>
            <div className="progress-bar">
              <span style={{ width: `${getCourseCompletion(course, progress)}%` }} />
            </div>
            <strong>{course.outcome}</strong>
            <ul className="module-preview-list">
              {course.modules.map((module) => (
                <li key={module.id}>{module.title}</li>
              ))}
            </ul>
            <a className="primary-link compact" href="#/course" onClick={() => setActiveCourse(course.id)}>
              <PlayCircle size={16} /> Open course
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
