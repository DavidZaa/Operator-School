# Setup

## Requirements

- Node 26 or newer recommended because the API uses `node:sqlite`.
- npm 11.12.1 is recorded in `package.json`.

## Install

```bash
npm install
```

## Seed Database

```bash
npm run seed
```

This creates `data/ai-operator-school.sqlite` and a demo account:

```text
demo@aioperatorschool.com
operator123
```

## Run Full App

```bash
npm run dev:full
```

- Client: `http://localhost:3000`
- API: `http://localhost:8787`

After login, the app opens to the learner home page. Use **Courses** to choose a course and **Learn** to work through modules, practices, and progress.

## Verify

```bash
npm run lint
npm test
npm run build
```

## Notes

The UI supports a local learning path through localStorage so course progress, practice submissions, diagnostic results, project submission, feedback, and portfolio loops can be explored quickly.
