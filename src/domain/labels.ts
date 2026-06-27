import type { PlanTier, TrackId, UserRole } from "@/domain/schemas";

export const roleLabels: Record<UserRole, string> = {
  individual: "Individual learner",
  student: "Student",
  job_seeker: "Job seeker",
  business_owner: "Small business owner",
  team_admin: "Company/team admin",
  instructor: "Instructor/admin",
};

export const trackLabels: Record<TrackId, string> = {
  students: "AI for students",
  "job-seekers": "AI for job seekers",
  "small-business": "AI for small business owners",
  "office-workers": "AI for office workers",
  marketers: "AI for marketers",
  researchers: "AI for researchers",
  engineers: "AI for engineers",
  founders: "AI for founders",
  beginners: "AI for nontechnical beginners",
};

export const planLabels: Record<PlanTier, string> = {
  free: "Free",
  pro: "Pro individual",
  cohort: "Cohort bootcamp",
  team: "Team",
  enterprise: "Enterprise",
};
