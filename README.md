# AEMISS Platform
### Association des Étudiants MISS — Digital Portal

A full-stack web application for the AEMISS student association: communication, event management, member management, news, documents, and administration — built with **Spring Boot 3 / Java 17** (backend) and **React + Tailwind CSS** (frontend).

---

## 1. Project structure

```
aemiss/
├── backend/                Spring Boot 3 REST API
│   ├── pom.xml
│   └── src/main/
│       ├── java/com/aemiss/
│       │   ├── controller/     REST controllers (presentation layer)
│       │   ├── service/        Business logic interfaces
│       │   ├── service/impl/   Business logic implementations
│       │   ├── repository/     Spring Data JPA repositories
│       │   ├── entity/         JPA entities (DB tables)
│       │   ├── dto/            Data Transfer Objects (API contracts)
│       │   ├── security/       JWT + Spring Security building blocks
│       │   ├── config/         Security / CORS / static files / seed data
│       │   └── exception/      Centralized error handling
│       └── resources/
│           ├── application.yml
│           └── schema.sql      Reference MySQL DDL (also auto-managed by Hibernate)
│
└── frontend/                React 18 + Tailwind CSS SPA
    └── src/
        ├── components/      Navbar, Footer, cards, route guard
        ├── pages/           One file per route (Home, About, Events, Dashboard...)
        ├── services/        Axios API clients (one per resource)
        └── context/         AuthContext (JWT session state)
```

This follows a classic **layered architecture**:
`Controller → Service → Repository → Entity`, with `DTOs` isolating the API
contract from persistence models, and a dedicated `security` package for JWT.

---

## 2. Backend — getting started

### Requirements
- Java 17+
- Maven 3.9+
- MySQL 8+

### Setup

1. Create the database (or let Hibernate/`ddl-auto=update` do it — `schema.sql` is provided for reference/manual setup):
   ```sql
   CREATE DATABASE aemiss_db CHARACTER SET utf8mb4;
   ```

2. Configure environment variables (or edit `src/main/resources/application.yml` directly):
   ```
   DB_USERNAME=root
   DB_PASSWORD=root
   JWT_SECRET=change_this_in_production_please
   MAIL_USERNAME=your_smtp_user
   MAIL_PASSWORD=your_smtp_password
   ```

3. Run:
   ```bash
   cd backend
   mvn spring-boot:run
   ```

The API starts on **http://localhost:8080**. Swagger UI is available at
`/swagger-ui.html`.

A default administrator account is seeded automatically on first run:
```
email:    admin@aemiss.mg
password: Admin@2026
```
**Change this password immediately in production.**

### Key REST endpoints

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Create an account (optionally as student member) |
| POST | `/api/auth/login` | Public | Returns a JWT |
| POST | `/api/auth/forgot-password` / `/reset-password` | Public | Password recovery flow |
| GET | `/api/events`, `/upcoming`, `/past`, `/{id}` | Public | List / view events |
| POST/PUT/DELETE | `/api/events/**` | BUREAU_MEMBER, ADMIN | Manage events |
| POST | `/api/events/{id}/register` | Authenticated | Register to an event |
| GET | `/api/news`, `/api/news/search` | Public | News & announcements |
| GET | `/api/members/directory` | Public | Member directory |
| GET/PATCH | `/api/members/**` | Authenticated / ADMIN | Profiles & membership status |
| GET/POST | `/api/documents` | Public read / BUREAU+ write | Document center |
| POST | `/api/contact` | Public | Contact form |
| POST | `/api/upload` | Authenticated | Generic file upload (returns `/uploads/xxx` URL) |
| GET/PATCH/DELETE | `/api/admin/**` | ADMIN | Users, dashboard stats, messages |

### Roles & authorization
`ADMIN`, `BUREAU_MEMBER`, `STUDENT_MEMBER`, `VISITOR` — enforced with
`@PreAuthorize` at the controller layer and centrally in `SecurityConfig`
(method-level + URL-pattern rules). JWT is validated on every request by
`JwtAuthenticationFilter`; `AuthEntryPointJwt` returns clean 401 JSON
instead of default HTML error pages.

---

## 3. Frontend — getting started

### Requirements
- Node.js 18+

### Setup

```bash
cd frontend
npm install
npm start
```

Runs on **http://localhost:3000** and expects the API at
`REACT_APP_API_URL` (see `.env`, defaults to `http://localhost:8080/api`).

### Pages
Home, About, Members (directory + profile), Events (list + detail +
registration), News (list + detail + search), Gallery, Documents,
Contact, Login/Register/Forgot-password, and a role-protected
**Admin/Bureau Dashboard** (`/dashboard`) with sections for users, events,
news, documents and contact messages.

---

## 4. Database schema

See `backend/src/main/resources/schema.sql` for the full DDL
(`users`, `members`, `events`, `event_registrations`, `news`,
`documents`, `contact_messages`, plus `gallery_media` and
`partnerships` supporting tables for the gallery and homepage stats).

---

## 5. Notes & next steps for production

- Set a strong `JWT_SECRET` and real SMTP credentials via environment variables.
- Wire `AuthServiceImpl.forgotPassword` to an actual `JavaMailSender` call.
- Add refresh-token rotation if long-lived sessions are required.
- Move file storage to S3/Cloud storage instead of local `/uploads` for scale.
- Add pagination to list endpoints (members, events, news) as data grows.
- Add integration tests (`spring-boot-starter-test` is already included).
