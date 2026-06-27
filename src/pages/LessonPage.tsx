import { useState } from "react";

import { lessons } from "@/data/curriculum";

export function LessonPage() {
  const [lessonId, setLessonId] = useState(lessons[0]?.id ?? "");
  const lesson = lessons.find((candidate) => candidate.id === lessonId) ?? lessons[0];

  if (lesson === undefined) {
    return null;
  }

  return (
    <section className="lesson-layout">
      <aside className="lesson-list">
        <p className="eyebrow">Interactive lessons</p>
        {lessons.map((candidate) => (
          <button className={candidate.id === lesson.id ? "active lesson-tab" : "lesson-tab"} key={candidate.id} onClick={() => setLessonId(candidate.id)} type="button">
            <span>{candidate.title}</span>
            <small>{candidate.durationMinutes} min</small>
          </button>
        ))}
      </aside>
      <article className="lesson-reader">
        <p className="eyebrow">{lesson.level}</p>
        <h1>{lesson.title}</h1>
        <div className="tag-row">
          {lesson.concepts.map((concept) => (
            <span key={concept}>{concept}</span>
          ))}
        </div>
        {lesson.content.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <div className="exercise-box">
          <strong>Workplace exercise</strong>
          <p>{lesson.workplaceExercise}</p>
        </div>
        <a className="primary-link" href="#/projects">
          Continue to Project Lab
        </a>
      </article>
    </section>
  );
}
