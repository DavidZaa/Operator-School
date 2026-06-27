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

## Verify

```bash
npm run lint
npm test
npm run build
```

## Notes

The UI also supports a local demo path through localStorage so the diagnostic, project submission, feedback, and portfolio loop can be explored even if a hosted API is not configured yet.
