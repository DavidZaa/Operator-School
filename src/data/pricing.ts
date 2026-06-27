import type { PlanTier } from "../domain/schemas";

export type PricingPlan = {
  id: PlanTier;
  price: string;
  cadence: string;
  buyer: string;
  features: string[];
  limits: string;
  cta: string;
};

export const pricingPlans: PricingPlan[] = [
  {
    id: "free",
    price: "$0",
    cadence: "forever",
    buyer: "Curious learner",
    features: ["Diagnostic survey", "3 foundation lessons", "1 Project Lab submission", "Basic portfolio"],
    limits: "Limited lessons and one graded project",
    cta: "Start free",
  },
  {
    id: "pro",
    price: "$29",
    cadence: "per month",
    buyer: "Professional or job seeker",
    features: ["All lessons", "Unlimited projects", "AI grading", "Portfolio exports", "Workflow templates"],
    limits: "Individual account",
    cta: "Upgrade to Pro",
  },
  {
    id: "cohort",
    price: "$799",
    cadence: "per bootcamp",
    buyer: "Learner who wants accountability",
    features: ["6-week cohort", "Live implementation reviews", "Capstone", "Certification", "Career and business demos"],
    limits: "Seat-based cohort enrollment",
    cta: "Join a cohort",
  },
  {
    id: "team",
    price: "$59",
    cadence: "per seat/month",
    buyer: "Small business or team",
    features: ["Team dashboard", "Role-based paths", "Manager analytics", "Shared project library", "Admin reporting"],
    limits: "Minimum 5 seats",
    cta: "Train a team",
  },
  {
    id: "enterprise",
    price: "Custom",
    cadence: "annual",
    buyer: "Company-wide AI transformation",
    features: ["Custom curriculum", "SSO-ready auth model", "Team analytics", "Private project rubrics", "Instructor console"],
    limits: "Custom implementation",
    cta: "Talk to sales",
  },
];
