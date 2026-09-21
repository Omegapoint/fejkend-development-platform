# Fejkend Development Platform

Welcome to FDP! This project is a learning platform that mimics patterns and
technologies used in Swedbank's Frontend Development Platform.

The repository has an Angular frontend, a Spring Boot mock backend, and lab
instructions for building an account-opening flow. This README is the overview
and navigation page. The frontend and backend READMEs are the source of truth
for setup, run, test, build, and code-quality commands.

## Project Overview

- [`/frontend`](frontend) — Angular app and main lab work area. This represents FDP. See
  [`frontend/README.md`](frontend/README.md) for frontend setup, local
  development, Storybook, tests, build, linting, and formatting.
- [`/backend`](backend) — Spring Boot mock API server. This represents Andromeda. See
  [`backend/README.md`](backend/README.md) for backend setup, API details,
  Swagger UI, tests, and build commands.
- [`instructions.md`](instructions.md) — lab exercise walkthrough for building
  the table, API communication, and wizard flow.

## Getting Started

At a glance, the project needs Node.js and npm for the frontend, JDK for the
backend, Git, and a modern web browser. Exact versions and commands live in the
component READMEs:

1. Start the frontend with the instructions in
   [`frontend/README.md`](frontend/README.md).
2. Start the backend in a separate terminal with the instructions in
   [`backend/README.md`](backend/README.md) when working with API-backed
   features.

The frontend runs on `http://localhost:4200/`. The backend runs on
`http://localhost:8080/`.

## Where to Find Things

- Frontend development, Storybook, tests, builds, and code quality:
  [`frontend/README.md`](frontend/README.md)
- Backend development, API endpoints, Swagger UI, tests, and builds:
  [`backend/README.md`](backend/README.md)
- Lab exercises for learners: [`instructions.md`](instructions.md)
- CI checks: [`.github/workflows`](.github/workflows)

## Ways of Working in FDP

This platform also mimics some of the ways of working found in FDP:

### PRs and CI checks

FDP uses **PRs** where code quality checks are run automatically. In FDP a PR
cannot be merged until all checks have passed. Due to technical limitations of
this repo, we need to manually verify that all checks have passed before
merging.

The CI checks cover git hygiene, frontend formatting, linting, tests and build,
and backend formatting, static analysis, tests and build. See
[`.github/workflows`](.github/workflows) for the exact workflow definitions.

### Linear commit history

FDP uses a **linear git history** (and _no merge commits_) so **Rebase and
merge** is used when merging PRs.

### Commit messages

FDP enforces the allowed format of commit messages, which should be written in the
following format:

`<type>(<project name>-<issue number>): <regular commit message>`

- **type** must be one of the following: `feat`, `fix`, `docs`, `style`,
  `refactor`, `perf`, `test`, `chore`, `build`, or `ci`
- **project name** should be `FEJK` in this project
- **issue number** should be the number of the GitHub issue or issues it is
  associated with
- **regular commit message** should describe what the commit does. Example:
  `add colors to global css`

Example: `feat(FEJK-1337): implement dropdown component`
