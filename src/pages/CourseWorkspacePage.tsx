import { CheckCircle2, Circle, ClipboardCheck, PlayCircle, Save } from "lucide-react";
import { useState } from "react";

import { learningCourses, type LearningModule } from "@/data/learningCourses";
import {
  completeModule,
  createModuleKey,
  getCourseCompletion,
  getNextModule,
  getPracticeSubmission,
  loadLearningProgress,
  savePracticeSubmission,
  saveLearningProgress,
  setActiveCourse,
} from "@/lib/learningProgress";

export function CourseWorkspacePage() {
  const [progress, setProgress] = useState(loadLearningProgress());
  const activeCourse = learningCourses.find((course) => course.id === progress.activeCourseId) ?? learningCourses[0];
  const firstModule = activeCourse === undefined ? undefined : getNextModule(activeCourse, progress);
  const [activeModuleId, setActiveModuleId] = useState(firstModule?.id ?? "");
  const activeModule = activeCourse?.modules.find((module) => module.id === activeModuleId) ?? firstModule;
  const savedSubmission =
    activeCourse !== undefined && activeModule !== undefined
      ? getPracticeSubmission(progress, activeCourse.id, activeModule.id)
      : undefined;
  const [practiceResponse, setPracticeResponse] = useState(savedSubmission?.response ?? "");

  if (activeCourse === undefined || activeModule === undefined) {
    return (
      <section className="empty-state">
        <h1>No course selected</h1>
        <a className="primary-link" href="#/courses">
          Choose a course
        </a>
      </section>
    );
  }

  const selectedCourse = activeCourse;
  const selectedModule = activeModule;
  const moduleComplete = progress.completedModuleIds.includes(createModuleKey(selectedCourse.id, selectedModule.id));

  function handleCourseChange(courseId: string) {
    const nextProgress = setActiveCourse(courseId);
    const nextCourse = learningCourses.find((course) => course.id === courseId);
    const nextModule = nextCourse === undefined ? undefined : getNextModule(nextCourse, nextProgress);
    setProgress(nextProgress);
    setActiveModuleId(nextModule?.id ?? "");
    setPracticeResponse("");
  }

  function handleModuleChange(module: LearningModule) {
    setActiveModuleId(module.id);
    const submission = getPracticeSubmission(progress, selectedCourse.id, module.id);
    setPracticeResponse(submission?.response ?? "");
  }

  function handleSavePractice() {
    const nextProgress = savePracticeSubmission(selectedCourse.id, selectedModule.id, practiceResponse);
    setProgress(nextProgress);
  }

  function handleCompleteModule() {
    const withPractice = practiceResponse.trim().length > 0 ? savePracticeSubmission(selectedCourse.id, selectedModule.id, practiceResponse) : progress;
    const nextProgress = completeModule(selectedCourse.id, selectedModule.id);
    const mergedProgress = {
      ...nextProgress,
      practiceSubmissions: withPractice.practiceSubmissions,
    };
    setProgress(saveLearningProgress(mergedProgress));
  }

  return (
    <section className="course-workspace">
      <aside className="course-sidebar">
        <label>
          Course
          <select onChange={(event) => handleCourseChange(event.target.value)} value={selectedCourse.id}>
            {learningCourses.map((course) => (
              <option key={course.id} value={course.id}>
                {course.title}
              </option>
            ))}
          </select>
        </label>
        <div className="course-progress-box">
          <span>Course progress</span>
        <strong>{getCourseCompletion(selectedCourse, progress)}%</strong>
        <div className="progress-bar">
            <span style={{ width: `${getCourseCompletion(selectedCourse, progress)}%` }} />
          </div>
        </div>
        <nav className="module-nav" aria-label="Course modules">
          {selectedCourse.modules.map((module) => {
            const complete = progress.completedModuleIds.includes(createModuleKey(selectedCourse.id, module.id));
            return (
              <button className={module.id === selectedModule.id ? "module-button active" : "module-button"} key={module.id} onClick={() => handleModuleChange(module)} type="button">
                {complete ? <CheckCircle2 size={18} /> : <Circle size={18} />}
                <span>{module.title}</span>
                <small>{module.minutes} min</small>
              </button>
            );
          })}
        </nav>
      </aside>
      <article className="module-reader">
        <div className="module-kicker">
          <span>{selectedCourse.level}</span>
          <span>{selectedModule.minutes} minutes</span>
          {moduleComplete ? <span>Complete</span> : null}
        </div>
        <h1>{selectedModule.title}</h1>
        <p className="module-summary">{selectedModule.summary}</p>
        <section className="module-block">
          <h2>
            <PlayCircle size={20} /> Learn
          </h2>
          {selectedModule.lesson.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>
        <section className="module-block">
          <h2>
            <ClipboardCheck size={20} /> Objectives
          </h2>
          <ul className="check-list vertical">
            {selectedModule.objectives.map((objective) => (
              <li key={objective}>{objective}</li>
            ))}
          </ul>
        </section>
        <section className="module-block quiz-block">
          <h2>Quick check</h2>
          {selectedModule.quiz.map((question) => (
            <div className="quiz-card" key={question.prompt}>
              <strong>{question.prompt}</strong>
              <div className="quiz-options">
                {question.options.map((option) => (
                  <span className={option === question.answer ? "correct" : ""} key={option}>
                    {option}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </section>
        <section className="practice-panel">
          <p className="eyebrow">Practice</p>
          <h2>{selectedModule.practice.title}</h2>
          <p>{selectedModule.practice.prompt}</p>
          <strong>Deliverable: {selectedModule.practice.deliverable}</strong>
          <ul>
            {selectedModule.practice.checklist.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <label>
            Your practice response
            <textarea onChange={(event) => setPracticeResponse(event.target.value)} rows={8} value={practiceResponse} />
          </label>
          <div className="hero-actions">
            <button className="secondary-button" onClick={handleSavePractice} type="button">
              <Save size={17} /> Save practice
            </button>
            <button className="primary-button" onClick={handleCompleteModule} type="button">
              <CheckCircle2 size={17} /> Mark module complete
            </button>
          </div>
        </section>
      </article>
    </section>
  );
}
