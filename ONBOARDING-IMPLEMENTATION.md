# Vidya Niketan SMS – Admin Operations Onboarding

## Added routes
- `/onboarding/customer` – School/Institution, School Admin, Teacher, Parent, Student
- `/onboarding/partner` – Partner signup/signin
- `/onboarding/workforce` – Super Admin, Operation Support Team, Contractor
- `/admin-onboarding-approvals` – pending application review screen

## Backend endpoints
- `POST /api/onboarding/applications` – submits a pending application; password is BCrypt-hashed.
- `GET /api/onboarding/applications?status=PENDING` – returns application summaries without password hashes.
- `POST /api/onboarding/applications/{id}/approve` – creates the user account from a pending request.
- `POST /api/onboarding/applications/{id}/reject` – rejects a pending request.
- Existing `POST /api/user/login` is reused for sign in.

The new JPA entity is `onboarding_applications`; `spring.jpa.hibernate.ddl-auto=update` creates/updates its table when the backend starts.

## Run
1. Back up your current project and PostgreSQL database first.
2. Extract this archive over a separate copy of the project (do not overwrite your only working copy).
3. Set the PostgreSQL password through an environment variable/configuration rather than committing credentials.
4. From project root, run `./mvnw spring-boot:run` (Windows: `mvnw.cmd spring-boot:run`).
5. In another terminal: `cd frontend`, `npm.cmd install`, `npm.cmd run dev`.
6. Open the Vite URL and use the onboarding links below the existing sign-in form.

## Important security work before real use
The uploaded project's existing `SecurityConfig` permits all requests, and its custom login currently does not issue a server-verified session/token. Therefore the approval/list endpoints in this implementation are a functional development flow, **not production-secure**. Before deployment, protect approval endpoints with authenticated ADMIN/SYSTEM_ADMIN authorization (e.g. Spring Security session/JWT), protect the existing user-management endpoints, and avoid public account creation for privileged roles without an invitation/verification policy. Also rotate any database credential that was stored in the uploaded configuration.
