import { learningCourses, type LearningCourse } from "@/data/learningCourses";

export type PracticeSubmission = {
  courseId: string;
  moduleId: string;
  response: string;
  submittedAt: string;
};

export type LearningProgress = {
  completedModuleIds: string[];
  activeCourseId: string;
  practiceSubmissions: PracticeSubmission[];
};

const progressKey = "aos_learning_progress";

export function loadLearningProgress(): LearningProgress {
  const stored = window.localStorage.getItem(progressKey);

  if (stored === null) {
    return defaultProgress();
  }

  return JSON.parse(stored) as LearningProgress;
}

export function saveLearningProgress(progress: LearningProgress): LearningProgress {
  window.localStorage.setItem(progressKey, JSON.stringify(progress));
  return progress;
}

export function setActiveCourse(courseId: string): LearningProgress {
  const progress = loadLearningProgress();
  return saveLearningProgress({ ...progress, activeCourseId: courseId });
}

export function completeModule(courseId: string, moduleId: string): LearningProgress {
  const progress = loadLearningProgress();
  const moduleKey = createModuleKey(courseId, moduleId);

  if (progress.completedModuleIds.includes(moduleKey)) {
    return progress;
  }

  return saveLearningProgress({
    ...progress,
    completedModuleIds: progress.completedModuleIds.concat(moduleKey),
  });
}

export function savePracticeSubmission(courseId: string, moduleId: string, response: string): LearningProgress {
  const progress = loadLearningProgress();
  const nextSubmission: PracticeSubmission = {
    courseId,
    moduleId,
    response,
    submittedAt: new Date().toISOString(),
  };
  const retainedSubmissions = progress.practiceSubmissions.filter(
    (submission) => submission.courseId !== courseId || submission.moduleId !== moduleId,
  );

  return saveLearningProgress({
    ...progress,
    practiceSubmissions: retainedSubmissions.concat(nextSubmission),
  });
}

export function getCourseCompletion(course: LearningCourse, progress: LearningProgress): number {
  if (course.modules.length === 0) {
    return 0;
  }

  const completedCount = course.modules.filter((module) =>
    progress.completedModuleIds.includes(createModuleKey(course.id, module.id)),
  ).length;

  return Math.round((completedCount / course.modules.length) * 100);
}

export function getOverallCompletion(progress: LearningProgress): number {
  const modules = learningCourses.flatMap((course) => course.modules.map((module) => createModuleKey(course.id, module.id)));

  if (modules.length === 0) {
    return 0;
  }

  const completedCount = modules.filter((moduleKey) => progress.completedModuleIds.includes(moduleKey)).length;
  return Math.round((completedCount / modules.length) * 100);
}

export function getNextModule(course: LearningCourse, progress: LearningProgress) {
  return course.modules.find((module) => !progress.completedModuleIds.includes(createModuleKey(course.id, module.id))) ?? course.modules[0];
}

export function getPracticeSubmission(progress: LearningProgress, courseId: string, moduleId: string): PracticeSubmission | undefined {
  return progress.practiceSubmissions.find((submission) => submission.courseId === courseId && submission.moduleId === moduleId);
}

export function createModuleKey(courseId: string, moduleId: string): string {
  return `${courseId}:${moduleId}`;
}

function defaultProgress(): LearningProgress {
  const firstCourse = learningCourses[0];

  return {
    completedModuleIds: [],
    activeCourseId: firstCourse?.id ?? "ai-foundations",
    practiceSubmissions: [],
  };
}
