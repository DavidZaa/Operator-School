import { ArrowRight, BookOpenCheck, Clock, GraduationCap, PencilLine, Trophy } from "lucide-react";

import { learningCourses } from "@/data/learningCourses";
import { useAuth } from "@/context/AuthContext";
import {
  getCourseCompletion,
  getNextModule,
  getOverallCompletion,
  loadLearningProgress,
  setActiveCourse,
} from "@/lib/learningProgress";

export function LearnerHomePage() {
  const { user } = useAuth();
  const progress = loadLearningProgress();
  const activeCourse = learningCourses.find((course) => course.id === progress.activeCourseId) ?? learningCourses[0];
  const nextModule = activeCourse === undefined ? undefined : getNextModule(activeCourse, progress);
  const completedPracticeCount = progress.practiceSubmissions.length;
  const overallCompletion = getOverallCompletion(progress);

  function handleContinueCourse() {
    if (activeCourse !== undefined) {
      setActiveCourse(activeCourse.id);
    }
  }

  return (
    <section className="learner-home">
      <header className="learning-hero">
        <div>
          <p className="eyebrow">Today&apos;s learning</p>
          <h1>Welcome back, {user?.name ?? "learner"}.</h1>
          <p>
            Build AI skill by working through short modules, doing the practice, and saving proof that you can use AI in real work.
          </p>
          <div className="hero-actions">
            <a className="primary-link" href="#/course" onClick={handleContinueCourse}>
              Continue learning <ArrowRight size={18} />
            </a>
            <a className="secondary-link light" href="#/courses">
              Browse courses
            </a>
          </div>
        </div>
        <div className="learning-card">
          <span>Current course</span>
          <strong>{activeCourse?.title ?? "Choose a course"}</strong>
          <p>{nextModule === undefined ? "Pick a course to begin." : `Next module: ${nextModule.title}`}</p>
          <div className="progress-bar" aria-label="Course progress">
            <span style={{ width: `${activeCourse === undefined ? 0 : getCourseCompletion(activeCourse, progress)}%` }} />
          </div>
        </div>
      </header>
      <div className="section-grid four">
        <HomeMetric icon={<GraduationCap />} label="Overall progress" value={`${overallCompletion}%`} />
        <HomeMetric icon={<BookOpenCheck />} label="Courses" value={String(learningCourses.length)} />
        <HomeMetric icon={<PencilLine />} label="Practices saved" value={String(completedPracticeCount)} />
        <HomeMetric icon={<Trophy />} label="Modules complete" value={String(progress.completedModuleIds.length)} />
      </div>
      <section className="learning-section">
        <div className="panel-header">
          <div>
            <p className="eyebrow">Course path</p>
            <h2>Start with foundations, then move into practical AI workflows.</h2>
          </div>
          <a href="#/courses">All courses</a>
        </div>
        <div className="learning-course-row">
          {learningCourses.map((course) => (
            <button className="learning-course-pill" key={course.id} onClick={() => setActiveCourse(course.id)} type="button">
              <span>{course.level}</span>
              <strong>{course.title}</strong>
              <small>
                <Clock size={14} /> {course.modules.reduce((sum, module) => sum + module.minutes, 0)} min
              </small>
              <div className="progress-bar">
                <span style={{ width: `${getCourseCompletion(course, progress)}%` }} />
              </div>
            </button>
          ))}
        </div>
      </section>
      <section className="split-layout">
        <article className="panel">
          <h2>How to use the school</h2>
          <ol className="roadmap-list">
            <li>Choose a course from the learning path.</li>
            <li>Read one module and answer the quick quiz.</li>
            <li>Complete the practice deliverable in your own words.</li>
            <li>Mark the module complete and continue to the next skill.</li>
            <li>Use Project Lab later to turn your learning into portfolio artifacts.</li>
          </ol>
        </article>
        <article className="panel">
          <h2>This week&apos;s target</h2>
          <ul className="check-list vertical">
            <li>Finish AI history and the current wave.</li>
            <li>Create your AI opportunity map.</li>
            <li>Build one structured prompt template.</li>
            <li>Save one practice response you would be willing to show someone.</li>
          </ul>
        </article>
      </section>
    </section>
  );
}

function HomeMetric({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <article className="stat-card">
      <span className="card-icon">{icon}</span>
      <strong>{value}</strong>
      <span>{label}</span>
    </article>
  );
}
