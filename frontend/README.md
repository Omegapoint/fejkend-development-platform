# Fejkend Development Platform Frontend

This is the Angular frontend for the Fejkend Development Platform. The mock
backend must be running separately for API-backed features to work.

## Prerequisites

- Node.js 24 and npm 11.19.0
- Git and a modern web browser

The backend requires JDK 25. See [`../backend/README.md`](../backend/README.md)
for backend setup instructions. The exact npm version is declared in
`package.json`.

## Development server

From this directory, install the dependencies and start the frontend:

```bash
npm install
npm start
```

Open `http://localhost:4200/`. Start the backend in a separate terminal before
using features that call the API:

```bash
cd ../backend
./gradlew bootRun
```

The backend listens on `http://localhost:8080`.

To install exactly from the lockfile, use `npm ci` instead of `npm install`.

## Storybook

To start Storybook, run:

```bash
npm run storybook
```

Storybook is available at `http://localhost:6006/`.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute tests with the [Vitest](https://vitest.dev/) test runner, use:

```bash
ng test
```

For a single non-watch CI run, use `npm run test:ci`.

## Code quality

```bash
npm run lint
npm run format:check
```

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
