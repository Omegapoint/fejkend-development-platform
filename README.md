# fejkend-development-platform

Learning project: an Angular frontend talks to a minimal mock backend. The
backend isn't meant to be studied — it just simulates a Java-style API so
the frontend has something realistic to call.

## Structure

- `/backend` — mock API server (Node.js, no dependencies). Download and run, don't modify.
- `/frontend` — Angular app. This is where the actual learning/work happens.

## Running the backend

```bash
cd backend
npm start
```

Server listens on `http://localhost:8080` and exposes `GET /exp-api/accounts`.

Each request is answered after a random delay (200–1500ms) with one of three
fixed outcomes, picked at random: two different lists of accounts (fields:
`account-number`, `balance`, `custom-name`) and one error payload. This
simulates real-world network latency and failures for the frontend to handle.

## Running the frontend

TODO
