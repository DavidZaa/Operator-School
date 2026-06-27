import { beforeEach, describe, expect, it } from "vitest";

import { learningCourses } from "@/data/learningCourses";
import {
  completeModule,
  createModuleKey,
  getCourseCompletion,
  getOverallCompletion,
  loadLearningProgress,
  savePracticeSubmission,
  setActiveCourse,
} from "@/lib/learningProgress";

describe("learning progress", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("starts learners on the first learning course", () => {
    const progress = loadLearningProgress();

    expect(progress.activeCourseId).toBe(learningCourses[0]?.id);
    expect(progress.completedModuleIds).toEqual([]);
  });

  it("tracks active course, practice submissions, and module completion", () => {
    const course = learningCourses[1];
    const module = course?.modules[0];

    expect(course).toBeDefined();
    expect(module).toBeDefined();

    if (course === undefined || module === undefined) {
      return;
    }

    setActiveCourse(course.id);
    savePracticeSubmission(course.id, module.id, "My structured practice response with source, checklist, and output.");
    const progress = completeModule(course.id, module.id);

    expect(progress.activeCourseId).toBe(course.id);
    expect(progress.completedModuleIds).toContain(createModuleKey(course.id, module.id));
    expect(getCourseCompletion(course, progress)).toBeGreaterThan(0);
    expect(getOverallCompletion(progress)).toBeGreaterThan(0);
  });
});
