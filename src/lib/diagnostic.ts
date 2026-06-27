import { courses, lessons, projects } from "../data/curriculum";
import type { DiagnosticInput, DiagnosticResult, TrackId } from "../domain/schemas";

const roleTrackMap: Record<DiagnosticInput["role"], TrackId> = {
  individual: "beginners",
  student: "students",
  job_seeker: "job-seekers",
  business_owner: "small-business",
  team_admin: "office-workers",
  instructor: "office-workers",
};

const keywordTrackMap: Array<{ keywords: string[]; trackId: TrackId }> = [
  { keywords: ["resume", "job", "career", "interview", "linkedin"], trackId: "job-seekers" },
  { keywords: ["study", "school", "exam", "research", "paper"], trackId: "students" },
  { keywords: ["business", "customer", "sales", "support", "operations", "sop"], trackId: "small-business" },
  { keywords: ["marketing", "content", "social", "campaign", "brand"], trackId: "marketers" },
  { keywords: ["data", "analysis", "dataset", "experiment", "literature"], trackId: "researchers" },
  { keywords: ["code", "engineering", "developer", "software", "api"], trackId: "engineers" },
  { keywords: ["startup", "founder", "investor", "product", "growth"], trackId: "founders" },
  { keywords: ["admin", "office", "email", "meetings", "reporting"], trackId: "office-workers" },
];

function scoreTrack(input: DiagnosticInput, trackId: TrackId): number {
  const text = [
    input.goal,
    input.jobFunction,
    input.targetOutcome,
    ...input.currentTools,
    ...input.painPoints,
  ]
    .join(" ")
    .toLowerCase();

  let score = roleTrackMap[input.role] === trackId ? 5 : 0;

  for (const keywordGroup of keywordTrackMap) {
    if (keywordGroup.trackId !== trackId) {
      continue;
    }

    for (const keyword of keywordGroup.keywords) {
      if (text.includes(keyword)) {
        score += 3;
      }
    }
  }

  if (input.technicalLevel === "beginner" && trackId === "beginners") {
    score += 4;
  }

  if (input.teamSize > 4 && (trackId === "office-workers" || trackId === "small-business")) {
    score += 2;
  }

  return score;
}

export function generateDiagnostic(input: DiagnosticInput): DiagnosticResult {
  const rankedTracks = keywordTrackMap
    .map(({ trackId }) => trackId)
    .concat(["beginners", roleTrackMap[input.role]])
    .filter((trackId, index, allTracks) => allTracks.indexOf(trackId) === index)
    .map((trackId) => ({ trackId, score: scoreTrack(input, trackId) }))
    .toSorted((left, right) => right.score - left.score);

  const topTrack = rankedTracks[0]?.trackId ?? "beginners";
  const secondaryTrackIds = rankedTracks
    .slice(1, 4)
    .filter((track) => track.score > 0)
    .map((track) => track.trackId);

  const recommendedLessonIds = courses
    .filter((course) => course.trackIds.includes(topTrack))
    .flatMap((course) => course.lessonIds)
    .slice(0, 6);

  const recommendedProjects = projects
    .filter((project) => project.trackIds.includes(topTrack))
    .toSorted((left, right) => left.estimatedHours - right.estimatedHours)
    .slice(0, 4)
    .map((project) => project.id);

  const readinessScore = computeReadinessScore(input);

  return {
    primaryTrackId: topTrack,
    secondaryTrackIds,
    readinessScore,
    recommendedProjects,
    recommendedLessonIds,
    summary: buildSummary(input, topTrack, readinessScore),
    firstWeekPlan: buildFirstWeekPlan(input, recommendedLessonIds, recommendedProjects),
  };
}

export function getLessonById(lessonId: string) {
  return lessons.find((lesson) => lesson.id === lessonId);
}

export function getProjectById(projectId: string) {
  return projects.find((project) => project.id === projectId);
}

function computeReadinessScore(input: DiagnosticInput): number {
  const baseByLevel: Record<DiagnosticInput["technicalLevel"], number> = {
    beginner: 42,
    comfortable: 62,
    advanced: 74,
  };

  const toolBonus = Math.min(input.currentTools.length * 4, 16);
  const painPointBonus = Math.min(input.painPoints.length * 3, 12);
  const hourBonus = input.weeklyHours >= 5 ? 10 : input.weeklyHours * 2;
  const teamBonus = input.teamSize > 1 ? 6 : 0;

  return Math.min(baseByLevel[input.technicalLevel] + toolBonus + painPointBonus + hourBonus + teamBonus, 96);
}

function buildSummary(input: DiagnosticInput, trackId: TrackId, readinessScore: number): string {
  const readiness =
    readinessScore >= 75
      ? "ready to move quickly into implementation projects"
      : "best served by pairing foundations with one narrow workflow project";

  return `Your strongest fit is ${trackId.replaceAll("-", " ")} because your goal is "${input.goal}" and your target outcome is "${input.targetOutcome}". You are ${readiness}.`;
}

function buildFirstWeekPlan(
  input: DiagnosticInput,
  recommendedLessonIds: string[],
  recommendedProjectIds: string[],
): string[] {
  const firstLesson = recommendedLessonIds[0] ?? "ai-history-wave";
  const secondLesson = recommendedLessonIds[1] ?? "prompting-operator";
  const firstProject = recommendedProjectIds[0] ?? "personal-productivity";

  return [
    `Day 1: Complete "${getLessonById(firstLesson)?.title ?? "AI history and why this wave matters"}" and write your AI adoption risk list.`,
    `Day 2: Complete "${getLessonById(secondLesson)?.title ?? "Prompting fundamentals for real work"}" and create one reusable prompt template.`,
    `Day 3: Start "${getProjectById(firstProject)?.title ?? "Build an AI-powered personal productivity system"}" with a real workflow from ${input.jobFunction}.`,
    "Day 4: Submit the first artifact for grading and revise based on feedback.",
    "Day 5: Add the finished workflow to your portfolio and define a measurable time-saving or quality metric.",
  ];
}
