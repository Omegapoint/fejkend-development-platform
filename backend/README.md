# Fejkend Development Platform Backend

This is a minimal Spring Boot mock API for the Angular frontend. It is provided
so the frontend has a realistic API to call and is not part of the main learning
work.

## Prerequisites

- JDK 25
- Git

The repository includes the Gradle wrapper, so Gradle does not need to be
installed separately. On macOS or Linux, use `./gradlew`; on Windows, use
`gradlew.bat`.

## Running the server

From this directory, run:

```bash
./gradlew bootRun
```

The server listens on `http://localhost:8080`.

Swagger UI is available at
`http://localhost:8080/swagger-ui/index.html`.

## API

The mock API exposes:

- `GET /exp-api/accounts`
- `POST /exp-api/add_account`

Each request has a random delay of 200 to 1500 milliseconds. Account requests
randomly return one of two account lists or an error payload, so the frontend
can handle latency and failures.

## Tests and build

```bash
./gradlew test
./gradlew build
```
