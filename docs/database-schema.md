# Database Schema

The MVP uses SQLite through Node's built-in `node:sqlite` module.

## Tables

### `teams`

- `id`
- `name`
- `seats`
- `plan`
- `created_at`

### `users`

- `id`
- `name`
- `email`
- `role`
- `plan`
- `team_id`
- `password_hash`
- `created_at`

### `sessions`

- `token`
- `user_id`
- `expires_at`

### `diagnostics`

- `id`
- `user_id`
- `input_json`
- `result_json`
- `created_at`

### `submissions`

- `id`
- `user_id`
- `project_id`
- `title`
- `body`
- `artifact_url`
- `score`
- `feedback_json`
- `created_at`

### `portfolio_artifacts`

- `id`
- `user_id`
- `project_id`
- `title`
- `summary`
- `score`
- `created_at`

### `subscriptions`

- `id`
- `user_id`
- `tier`
- `status`
- `checkout_ready`
- `created_at`

## Design Notes

Diagnostics and feedback are stored as JSON because their schemas will evolve quickly during MVP learning. User, team, session, subscription, and portfolio records are structured as durable relational tables.
