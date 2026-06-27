import { BookOpen } from "lucide-react";

import { courses, lessons } from "@/data/curriculum";
import { trackLabels } from "@/domain/labels";

export function CourseLibraryPage() {
  return (
    <section className="page-stack">
      <header className="page-header">
        <p className="eyebrow">Course library</p>
        <h1>Serious AI curriculum mapped to workplace implementation.</h1>
        <p>
          These courses are inspired by deep AI training topics: history, ML foundations, transformers, LLMs, infrastructure, workflow automation, safety, and business value.
        </p>
      </header>
      <div className="course-grid">
        {courses.map((course) => (
          <article className="course-card" key={course.id}>
            <BookOpen size={22} />
            <h2>{course.title}</h2>
            <p>{course.description}</p>
            <div className="tag-row">
              {course.trackIds.slice(0, 4).map((trackId) => (
                <span key={trackId}>{trackLabels[trackId]}</span>
              ))}
            </div>
            <ul>
              {course.lessonIds.map((lessonId) => {
                const lesson = lessons.find((candidate) => candidate.id === lessonId);
                return lesson === undefined ? null : <li key={lesson.id}>{lesson.title}</li>;
              })}
            </ul>
            <a className="secondary-link compact" href="#/lesson">
              Start course
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
