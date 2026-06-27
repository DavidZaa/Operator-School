import { z } from "zod";

export const UserRoleSchema = z.enum([
  "individual",
  "student",
  "job_seeker",
  "business_owner",
  "team_admin",
  "instructor",
]);

export const PlanTierSchema = z.enum([
  "free",
  "pro",
  "cohort",
  "team",
  "enterprise",
]);

export const TrackIdSchema = z.enum([
  "students",
  "job-seekers",
  "small-business",
  "office-workers",
  "marketers",
  "researchers",
  "engineers",
  "founders",
  "beginners",
]);

export const SkillLevelSchema = z.enum(["beginner", "comfortable", "advanced"]);

export const DiagnosticInputSchema = z.object({
  role: UserRoleSchema,
  goal: z.string().min(3),
  jobFunction: z.string().min(2),
  technicalLevel: SkillLevelSchema,
  weeklyHours: z.number().int().min(1).max(25),
  targetOutcome: z.string().min(3),
  currentTools: z.array(z.string()).default([]),
  painPoints: z.array(z.string()).default([]),
  teamSize: z.number().int().min(1).max(10000).default(1),
});

export const DiagnosticResultSchema = z.object({
  primaryTrackId: TrackIdSchema,
  secondaryTrackIds: z.array(TrackIdSchema),
  readinessScore: z.number().int().min(0).max(100),
  recommendedProjects: z.array(z.string()),
  recommendedLessonIds: z.array(z.string()),
  summary: z.string(),
  firstWeekPlan: z.array(z.string()),
});

export const LessonSchema = z.object({
  id: z.string(),
  courseId: z.string(),
  title: z.string(),
  durationMinutes: z.number().int().positive(),
  level: SkillLevelSchema,
  concepts: z.array(z.string()),
  workplaceExercise: z.string(),
  content: z.array(z.string()),
});

export const CourseSchema = z.object({
  id: z.string(),
  title: z.string(),
  trackIds: z.array(TrackIdSchema),
  description: z.string(),
  outcomes: z.array(z.string()),
  lessonIds: z.array(z.string()),
});

export const ProjectSchema = z.object({
  id: z.string(),
  title: z.string(),
  trackIds: z.array(TrackIdSchema),
  difficulty: SkillLevelSchema,
  estimatedHours: z.number().int().positive(),
  businessValue: z.string(),
  instructions: z.array(z.string()),
  starterTemplate: z.string(),
  assistantGuidance: z.array(z.string()),
  rubric: z.array(
    z.object({
      criterion: z.string(),
      weight: z.number().int().min(1).max(40),
      description: z.string(),
    }),
  ),
  portfolioArtifact: z.string(),
});

export const SubmissionInputSchema = z.object({
  projectId: z.string(),
  userId: z.string(),
  title: z.string().min(3),
  body: z.string().min(50),
  artifactUrl: z.string().optional(),
});

export const GradingResultSchema = z.object({
  score: z.number().int().min(0).max(100),
  level: z.enum(["needs_work", "solid", "operator_ready", "exceptional"]),
  strengths: z.array(z.string()),
  improvements: z.array(z.string()),
  rubricScores: z.array(
    z.object({
      criterion: z.string(),
      earned: z.number().int().min(0).max(40),
      possible: z.number().int().min(1).max(40),
      note: z.string(),
    }),
  ),
  portfolioSummary: z.string(),
});

export const UserSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string().email(),
  role: UserRoleSchema,
  plan: PlanTierSchema,
  teamId: z.string().optional(),
});

export const PortfolioArtifactSchema = z.object({
  id: z.string(),
  userId: z.string(),
  projectId: z.string(),
  title: z.string(),
  summary: z.string(),
  score: z.number().int().min(0).max(100),
  createdAt: z.string(),
});

export type UserRole = z.infer<typeof UserRoleSchema>;
export type PlanTier = z.infer<typeof PlanTierSchema>;
export type TrackId = z.infer<typeof TrackIdSchema>;
export type SkillLevel = z.infer<typeof SkillLevelSchema>;
export type DiagnosticInput = z.infer<typeof DiagnosticInputSchema>;
export type DiagnosticResult = z.infer<typeof DiagnosticResultSchema>;
export type Lesson = z.infer<typeof LessonSchema>;
export type Course = z.infer<typeof CourseSchema>;
export type Project = z.infer<typeof ProjectSchema>;
export type SubmissionInput = z.infer<typeof SubmissionInputSchema>;
export type GradingResult = z.infer<typeof GradingResultSchema>;
export type User = z.infer<typeof UserSchema>;
export type PortfolioArtifact = z.infer<typeof PortfolioArtifactSchema>;
