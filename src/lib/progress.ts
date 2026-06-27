export type ProgressSnapshot = {
  lessonsCompleted: number;
  lessonsTotal: number;
  projectsSubmitted: number;
  portfolioArtifacts: number;
  averageScore: number;
};

export function computeCompletionRate(completed: number, total: number): number {
  if (total <= 0) {
    return 0;
  }

  return Math.round((completed / total) * 100);
}
