import { describe, expect, it } from "vitest";

import { courses, lessons, projects } from "@/data/curriculum";
import { learningCourses, LearningCourseSchema } from "@/data/learningCourses";
import { CourseSchema, LessonSchema, ProjectSchema } from "@/domain/schemas";

describe("curriculum seed data", () => {
  it("validates all course, lesson, and project records", () => {
    expect(() => courses.forEach((course) => CourseSchema.parse(course))).not.toThrow();
    expect(() => lessons.forEach((lesson) => LessonSchema.parse(lesson))).not.toThrow();
    expect(() => projects.forEach((project) => ProjectSchema.parse(project))).not.toThrow();
  });

  it("ships enough project lab coverage for the MVP", () => {
    expect(projects.length).toBeGreaterThanOrEqual(10);
    expect(projects.every((project) => project.rubric.length >= 4)).toBe(true);
  });

  it("ships a real learning course structure with modules and practices", () => {
    expect(() => learningCourses.forEach((course) => LearningCourseSchema.parse(course))).not.toThrow();
    expect(learningCourses.length).toBeGreaterThanOrEqual(4);
    expect(learningCourses.every((course) => course.modules.length >= 3)).toBe(true);
    expect(learningCourses.every((course) => course.modules.every((module) => module.practice.checklist.length >= 4))).toBe(true);
  });
});
