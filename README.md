# AI Operator School

AI Operator School is an AI education tool for learning practical AI by doing real exercises. Learners log in, land on a learning home page, choose courses, work through modules, complete practices, track progress, and later turn skills into Project Lab portfolio artifacts.

## Product Surface

- Learner home page after login.
- Course library focused on learning AI.
- Course workspace with modules, lessons, objectives, quiz checks, and practice submissions.
- Progress tracking for modules, practices, courses, and overall learning.
- Landing page with the wedge: "AI training that turns employees into AI operators."
- Signup/login with user roles.
- Diagnostic survey and recommendation engine.
- Project Lab with real deliverables, templates, guidance, and rubrics.
- Submission and AI grading workflow.
- Portfolio of completed AI workflows.
- Team admin dashboard.
- Instructor/admin dashboard.
- Documentation page.

## Tech Stack

- React 19 + Vite
- TypeScript
- Native Node HTTP API
- `node:sqlite` persistent database
- Zod schema validation
- Vitest tests

## Quick Start

```bash
npm install
npm run seed
npm run dev:full
```

Open the Vite URL, usually `http://localhost:3000`.

Demo credentials:

```text
demo@aioperatorschool.com
operator123
```

## Verification

```bash
npm run lint
npm test
npm run build
```

## Architecture

The app has shared TypeScript domain logic:

- `src/domain/schemas.ts` defines roles, plans, diagnostics, lessons, courses, projects, submissions, grading, and portfolio artifacts.
- `src/data/learningCourses.ts` defines the primary education product: courses, modules, lessons, quizzes, practices, and capstones.
- `src/lib/learningProgress.ts` stores learner progress, active course, completed modules, and practice submissions.
- `src/data/curriculum.ts` seeds serious AI curriculum and project lab content.
- `src/lib/diagnostic.ts` generates role-based learning paths.
- `src/lib/grading.ts` scores project submissions against rubrics.
- `server/database.ts` creates and seeds SQLite tables for auth, sessions, diagnostics, submissions, subscriptions, and portfolio artifacts.

See:

- [Architecture](docs/architecture.md)
- [Database Schema](docs/database-schema.md)
- [Setup](docs/setup.md)
- [Curriculum Sources](docs/curriculum-sources.md)
- [YC Positioning](docs/yc-positioning.md)

## Product Philosophy

The first product is an education tool. The learner should immediately understand what to learn next, open a course, complete modules, practice the skill, and build toward applied projects. Monetization exists in the codebase only as future context; it is no longer the center of the product experience.
