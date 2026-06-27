# Architecture

## Overview

AI Operator School is a full-stack TypeScript MVP with a React/Vite client and native Node API. The core product behavior is shared domain logic rather than UI-only mock data.

## Client

- `src/App.tsx` defines the authenticated learning shell and hash-based routes.
- `src/pages/*` implements all required product pages.
- `src/context/AuthContext.tsx` handles demo auth plus API-backed signup/login.
- `src/lib/localState.ts` provides local demo persistence for diagnostic, grading, and portfolio artifacts.

## Domain

- `src/domain/schemas.ts` is the schema-first source of truth for user roles, plan tiers, diagnostics, curriculum, projects, submissions, grading results, and portfolio artifacts.
- `src/domain/labels.ts` centralizes user-facing labels.
- `src/data/learningCourses.ts` defines the primary education product: courses, modules, lessons, objectives, quizzes, practices, and capstones.

## Product Logic

- `src/lib/diagnostic.ts` maps role, goals, job function, technical level, tools, pain points, and team size into a personalized track, readiness score, first-week plan, lessons, and projects.
- `src/lib/grading.ts` scores submissions against project rubrics and creates feedback suitable for a portfolio artifact.
- `src/lib/progress.ts` computes progress indicators.
- `src/lib/learningProgress.ts` persists active course, completed modules, practice submissions, course progress, and overall learning progress.

## Server

- `server/index.ts` exposes API routes for health, catalog, auth, current user, diagnostics, submissions, portfolio, team analytics, admin overview, and tutor guidance.
- `server/database.ts` creates SQLite tables, stores users/sessions/diagnostics/submissions/artifacts, seeds the demo account, and returns analytics.

## Expansion Points

- Replace deterministic grading with an LLM grader behind the same `GradingResult` contract.
- Add Stripe checkout using the existing plan model.
- Add SSO and SCIM for enterprise accounts.
- Add team-specific private curriculum and rubrics.
- Export portfolio artifacts into PDFs, Notion, Google Docs, or company LMS systems.
