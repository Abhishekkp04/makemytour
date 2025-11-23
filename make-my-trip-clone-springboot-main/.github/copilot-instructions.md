This repository is a simple full-stack Next.js + Spring Boot (MongoDB) example. The file below is a compact, actionable guide for AI coding agents to be productive immediately.

- Purpose: implement, fix, or extend features across two parts:
  - Backend: Spring Boot Java service (port `8080`) with MongoDB repositories and REST controllers.
  - Frontend: Next.js app under `makemytour/` that calls the backend via `BACKEND_URL` in `makemytour/src/api/index.js`.

- Quick start (what to configure before running):
  - Backend: set `spring.data.mongodb.uri` in `src/main/resources/application.properties` (currently `your mongodb url`).
  - Frontend: set `const BACKEND_URL = "http://localhost:8080"` (or production backend) in `makemytour/src/api/index.js`.
  - Run backend: `./mvnw spring-boot:run` (Windows: `mvnw.cmd spring-boot:run`) from project root.
  - Run frontend: `cd makemytour && npm run dev` (or `yarn dev`) — Next.js listens on port `3000` by default.

- Architecture notes (read before making cross-cutting changes):
  - Backend packages:
    - `controllers/` — REST endpoints: `RootController`, `AdminController`, `UserController`, `BookingController`.
    - `models/` — MongoDB documents: `Users`, `Flight`, `Hotel` (IDs are stored as `String _id`).
    - `repositories/` — Spring Data `MongoRepository` interfaces used directly by services/controllers.
    - `services/` — business logic lives here (e.g., `BookingService` updates both user bookings and flight/hotel availability).
    - `config/SecurityConfig.java` — provides `PasswordEncoder` and a permissive CORS `WebMvcConfigurer`. Note: `application.properties` disables default Spring Security autoconfig.

- Key data flows and invariants to preserve:
  - Booking flow (see `BookingService`): check availability, decrement available seats/rooms in `Flight`/`Hotel`, persist change, add `Users.Booking` entry and save user.
  - User signup/login (see `UserServices`): passwords are stored encoded with `PasswordEncoder`; login uses `passwordEncoder.matches()`.
  - Repositories return domain objects directly; controllers wrap in `ResponseEntity` where appropriate.

- Frontend integration specifics:
  - All HTTP calls live in `makemytour/src/api/index.js`. The code expects `BACKEND_URL` to be set manually. Example: `axios.get(`${BACKEND_URL}/flight`)`.
  - Booking endpoints used by frontend: `/booking/flight` and `/booking/hotel` (backend expects query params `userId`, `flightId`/`hotelId`, `seats`/`rooms`, `price`).

- Conventions and patterns used here (not generic rules):
  - Mongo IDs are `String` fields named `_id` on models (getters are `getId()` in some models, getters vary slightly in naming for hotels: `gethotelName()` — preserve existing names when modifying models).
  - Services throw `RuntimeException` for error conditions (e.g., not enough seats) — when adding features, prefer returning meaningful HTTP codes in controllers or introduce custom exceptions if you refactor.
  - CORS is relaxed in `SecurityConfig`; frontend expects this during local development.

- Files to inspect first for feature work or bugfixes:
  - `src/main/java/.../controllers/*` — endpoints and routing.
  - `src/main/java/.../services/*` — business rules and transactions (booking logic).
  - `src/main/resources/application.properties` — MongoDB URL and server port.
  - `makemytour/src/api/index.js` — single source of truth for frontend->backend calls and the `BACKEND_URL` placeholder.

- Test / debug tips specific to this repo:
  - No integration or unit tests included; run backend and use `curl` or Postman to exercise endpoints.
  - Typical dev setup: start MongoDB (local or Atlas), run backend (`mvnw`), set `BACKEND_URL` to `http://localhost:8080` and run frontend (`npm run dev`).
  - When changing model field names, check both repo interfaces and the frontend payloads (the frontend passes JSON bodies directly to admin endpoints).

- When editing code, be explicit about assumptions in PR description:
  - State whether you changed model field naming (impact: database documents, frontend, repositories).
  - If you introduce new endpoints, document expected request shapes in `makemytour/src/api/index.js` or add a short comment near the new controller.

If any of these points are unclear or you'd like the file to include expanded examples (sample curl commands, env var suggestions, or a small troubleshooting checklist), tell me which part to expand.
