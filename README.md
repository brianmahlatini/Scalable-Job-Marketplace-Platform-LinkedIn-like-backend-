# Scalable Job Marketplace Platform

Scalable Job Marketplace Platform is a full-stack LinkedIn-like hiring platform with separate admin, employer, and job seeker experiences. It uses a React + TypeScript frontend, Spring Boot backend, PostgreSQL, Elasticsearch, Redis, Kafka, Flyway migrations, and Docker Compose.

The goal of this project is to demonstrate senior backend engineering fundamentals for a real SaaS hiring product: relational marketplace modeling, search indexing, filtered job discovery, dashboard caching, role-based access, candidate matching, event publishing, demo-safe fallbacks, and a frontend that separates pages, layout, route guards, API helpers, shared models, and reusable components.

## Features

- Register and login flow with email, password, and role selection.
- First registered account is automatically promoted to Admin.
- Later registrations can choose Employer or Job seeker.
- Admin area for platform user and role visibility.
- Employer dashboard for open jobs, applications, active roles, and Kafka notification status.
- Employer job posting workflow.
- Job marketplace with search and filters.
- Job detail page with role-aware actions.
- Job seeker job search experience.
- Candidate matching page with recommendation scores.
- PostgreSQL schema managed by Flyway migrations.
- Elasticsearch indexing for job search.
- Database fallback search when Elasticsearch is unavailable.
- Redis-backed recruiter dashboard caching.
- Cache error handling so Redis outages do not break core API responses.
- Kafka notification events for job posts and applications.
- Kafka fallback handling so demo flows continue if Kafka is unavailable.
- Dockerized backend, frontend, database, cache, broker, search engine, and Zookeeper.
- React frontend with routed pages, guarded routes, typed API helpers, and reusable layout/components.
- Frontend demo data fallback so the UI remains usable before real backend data is connected.

## Screenshots

### Registration

Registration accepts name, email, password, confirm password, and requested role. The first registered account becomes Admin automatically.

![Registration page with password and role dropdown](docs/images/register-page.png)

### Login

Login requires email and password for an existing registered account.

![Login page with email and password](docs/images/login-page.png)

### Admin Recruiter Dashboard

Admins have full access, including employer dashboard views.

![Admin view of recruiter dashboard](docs/images/admin-recruiter-dashboard.png)

### Admin Platform Control

The admin page shows registered users and their assigned roles.

![Admin platform control with user roles](docs/images/admin-platform-control.png)

### Employer Dashboard

Employers can monitor open jobs, application counts, queued events, and active roles.

![Employer dashboard with active roles](docs/images/employer-dashboard.png)

### Employer Job Marketplace

Employers can search the marketplace and post new jobs.

![Employer job marketplace](docs/images/employer-job-marketplace.png)

### Post Job Workflow

Employers can create job postings with company, recruiter email, title, location, workplace type, salary, skills, and description.

![Post job form](docs/images/post-job-workflow.png)

### Job Seeker Marketplace

Job seekers can search jobs without employer-only actions.

![Job seeker marketplace](docs/images/jobseeker-marketplace.png)

### Candidate Matches

Job seekers can view recommended jobs scored by matching logic.

![Candidate matches](docs/images/candidate-matches.png)

## User Roles

### Admin

- The first registered profile is assigned Admin.
- Admins can access the admin page.
- Admins can view registered users and roles.
- Admins have full access to employer and job seeker pages.
- Admins can inspect recruiter dashboard metrics.
- Admins can search jobs.
- Admins can post jobs.
- Admins can view candidate matches.

### Employer

- Employers can access the recruiter dashboard.
- Employers can search jobs.
- Employers can post jobs.
- Employers can view job details.
- Employers can view applications for jobs.
- Employers cannot access the admin control page.
- Employers do not see job seeker-only match navigation as their primary workflow.

### Job Seeker

- Job seekers can browse the job marketplace.
- Job seekers can view job details.
- Job seekers can apply to jobs using the demo candidate flow.
- Job seekers can view candidate matches.
- Job seekers cannot post jobs.
- Job seekers cannot access the employer dashboard.
- Job seekers cannot access admin routes.

## Authentication Flow

The frontend currently implements portfolio-demo authentication in browser storage. This keeps the project easy to run locally while the backend hiring APIs remain focused on marketplace behavior.

Registration accepts:

- name
- email
- password
- confirm password
- requested role

Role assignment rules:

- If no users exist, the registered account becomes Admin.
- If users already exist, the requested Employer or Job seeker role is assigned.
- Login requires email and password.
- Route guards redirect users away from pages their role cannot access.

Demo auth flow:

```text
React Login/Register Form
        |
        v
AuthContext
        |
        +--> register: create local user with role
        +--> login: validate email and password
        +--> session marker stored in localStorage
        |
        v
React Router guards check active user and role
        |
        v
Role-specific pages and sidebar links render
```

Public route:

```text
/login
```

Protected frontend routes:

```text
/admin       Admin only
/dashboard   Admin and Employer
/jobs        Admin, Employer, Job seeker
/jobs/new    Admin and Employer
/jobs/:id    Admin, Employer, Job seeker
/matches     Admin and Job seeker
```

## Tech Stack

### Frontend

- React 18
- TypeScript
- Vite
- React Router
- TanStack Query
- Lucide React icons
- CSS
- Nginx container for serving the production build

### Backend

- Java 17
- Spring Boot 3.3
- Spring Web
- Spring Data JPA
- Spring Data Elasticsearch
- Spring Data Redis
- Spring Kafka
- PostgreSQL JDBC
- Flyway database migrations
- Maven container build

### Infrastructure

- PostgreSQL 16
- Elasticsearch 8
- Redis 7
- Kafka
- Zookeeper
- Docker
- Docker Compose

## Architecture

```text
React + TypeScript Frontend
        |
        | HTTP API calls
        v
Spring Boot Job Marketplace API
        |
        +------------------------+------------------------+------------------+
        |                        |                        |                  |
        v                        v                        v                  v
PostgreSQL                 Elasticsearch               Redis              Kafka
Recruiters                 Job search index            Dashboard cache    notification-events
Candidates
Jobs
Applications
Skills
```

## Backend Domain Model

PostgreSQL stores the core marketplace relationships:

```text
recruiters
  id
  company_name
  contact_email
  created_at

candidates
  id
  full_name
  headline
  location
  desired_salary
  open_to_remote
  created_at
  updated_at

candidate_skills
  candidate_id
  skill

jobs
  id
  recruiter_id
  title
  description
  location
  workplace_type
  min_salary
  max_salary
  status
  created_at
  updated_at

job_skills
  job_id
  skill

applications
  id
  job_id
  candidate_id
  cover_letter
  status
  created_at
  updated_at
```

## Search And Matching

Job search is backed by Elasticsearch when available.

Search supports:

- text query
- skill filter
- location filter
- workplace type filter
- relevance score display

If Elasticsearch is unavailable, the backend falls back to database search so the API continues to work.

Candidate matching scores jobs using:

- shared skills
- location fit
- remote preference
- salary fit

Example scoring intent:

```text
Candidate profile
        |
        v
Load open jobs
        |
        v
Compare skills, location, remote preference, salary
        |
        v
Return ranked job matches
```

## Kafka Events

The backend publishes notification events to Kafka.

Topic:

```text
notification-events
```

Events are emitted for:

- job posted
- application submitted

Example event shape:

```json
{
  "type": "APPLICATION_SUBMITTED",
  "aggregateId": "uuid",
  "recipientId": "uuid",
  "message": "Amina Patel applied to Senior Java Platform Engineer",
  "metadata": {
    "candidateName": "Amina Patel",
    "jobTitle": "Senior Java Platform Engineer"
  },
  "occurredAt": "2026-05-23T00:00:00Z"
}
```

## Redis Cache

Redis caches recruiter dashboard responses.

Cached view:

```text
recruiter-dashboard:{recruiterId}
```

The backend includes cache error handling so a Redis issue does not prevent the dashboard from loading from the database.

## Demo Data

The project includes demo data in two layers:

- Backend seed data in `backend/src/main/resources/db/migration/V1__init.sql`.
- Frontend fallback data in `frontend/src/api/demoData.ts`.

This lets the UI work in both modes:

1. Full backend stack running: the frontend uses the Spring Boot API.
2. Backend services unavailable: the frontend falls back to local demo data.

Seeded demo examples:

- Northstar Talent Cloud
- ScaleForge Labs
- Amina Patel
- Senior Java Platform Engineer
- React Product Engineer
- Search Infrastructure Engineer
- Java, Kafka, PostgreSQL, React, TypeScript, Elasticsearch, Redis skills

## Project Structure

```text
SCALABLE JOB MARKETPLACE PLATFORM/
  backend/
    Dockerfile                                      Container build for Spring Boot API
    pom.xml                                         Maven dependencies
    src/main/java/com/marketplace/jobmarketplace/
      JobMarketplaceApplication.java                Spring Boot entry point

      application/
        ApplicationController.java                  Apply and list applications
        ApplicationRepository.java                  Application persistence
        ApplicationService.java                     Application workflow and events
        ApplicationStatus.java                      SUBMITTED, REVIEWING, SHORTLISTED, REJECTED, HIRED
        JobApplication.java                         Application entity
        dto/
          ApplyRequest.java                         Apply request record
          ApplicationResponse.java                  Application response record

      candidate/
        Candidate.java                              Candidate entity
        CandidateController.java                    Candidate profile and matches API
        CandidateRepository.java                    Candidate persistence
        CandidateService.java                       Candidate create/update/read logic
        dto/
          CandidateResponse.java                    Candidate response record
          UpsertCandidateRequest.java               Candidate create/update request

      common/
        ApiExceptionHandler.java                    Consistent API error responses
        ClockConfig.java                            UTC clock bean

      config/
        CorsConfig.java                             Frontend CORS config
        KafkaTopicConfig.java                       Notification topic definition
        RedisCacheConfig.java                       Redis cache TTL and error handling

      job/
        Job.java                                    Job entity
        JobController.java                          Job create/read/search API
        JobRepository.java                          Job persistence
        JobService.java                             Job posting workflow
        JobStatus.java                              DRAFT, OPEN, PAUSED, CLOSED
        WorkplaceType.java                          REMOTE, HYBRID, ONSITE
        dto/
          CreateJobRequest.java                     Job creation request
          JobResponse.java                          Job detail response
          JobSearchResponse.java                    Search response

      matching/
        CandidateMatchResponse.java                 Match response model
        MatchingService.java                        Candidate-job scoring logic

      notification/
        NotificationConsumer.java                   Kafka listener for demo logging
        NotificationEvent.java                      Event payload
        NotificationPublisher.java                  Kafka publisher with fallback

      recruiter/
        DashboardResponse.java                      Recruiter dashboard response
        Recruiter.java                              Recruiter entity
        RecruiterDashboardController.java           Dashboard API
        RecruiterDashboardService.java              Cached dashboard logic
        RecruiterJobSummary.java                    Dashboard job summary
        RecruiterRepository.java                    Recruiter persistence

      search/
        JobDocument.java                            Elasticsearch document
        JobSearchIndexer.java                       Indexing service
        JobSearchRepository.java                    Elasticsearch repository
        JobSearchService.java                       Search with database fallback
        SearchBootstrap.java                        Startup indexing

    src/main/resources/
      application.yml                               Datasource, Redis, Kafka, Elasticsearch config
      db/migration/
        V1__init.sql                                Flyway schema and seed data

  frontend/
    Dockerfile                                      Builds React app and serves with Nginx
    nginx.conf                                      Nginx SPA fallback and API proxy
    package.json                                    Frontend dependencies and scripts
    vite.config.ts                                  Vite dev server and proxy
    src/
      main.tsx                                      React bootstrap
      router.tsx                                    Public, protected, and role-protected routes
      styles.css                                    Global app styling
      types.ts                                      Shared TypeScript models

      api/
        applications.ts                             Application API helper
        candidates.ts                               Candidate match API helper
        demoData.ts                                 Frontend fallback data
        http.ts                                     Fetch helper
        jobs.ts                                     Job API helper
        recruiter.ts                                Dashboard API helper

      auth/
        auth.ts                                     Role and user models
        AuthContext.tsx                             Local demo auth state
        RequireAuth.tsx                             Route guard

      components/
        common/
          PageHeader.tsx                            Page title and actions
          StatCard.tsx                              Dashboard metric card
          TagList.tsx                               Skill tags
        jobs/
          JobCard.tsx                               Job search result card
          JobFilters.tsx                            Search filter controls
        layout/
          AppShell.tsx                              Sidebar, role nav, logout, outlet

      pages/
        AdminPage.tsx                               Admin platform control
        CandidateMatchesPage.tsx                    Candidate recommendations
        DashboardPage.tsx                           Recruiter dashboard
        HomeRedirect.tsx                            Role home redirect
        JobDetailPage.tsx                           Job detail and applications/apply action
        JobsPage.tsx                                Job marketplace
        LoginPage.tsx                               Login/register screen
        NewJobPage.tsx                              Post job form

  docs/
    images/
      register-page.png                             README screenshot: registration
      login-page.png                                README screenshot: login
      admin-recruiter-dashboard.png                 README screenshot: admin dashboard access
      admin-platform-control.png                    README screenshot: admin users and roles
      employer-dashboard.png                        README screenshot: employer dashboard
      employer-job-marketplace.png                  README screenshot: employer job search
      post-job-workflow.png                         README screenshot: post job form
      jobseeker-marketplace.png                     README screenshot: job seeker marketplace
      candidate-matches.png                         README screenshot: candidate matches

  docker-compose.yml                                Full local stack orchestration
  README.md                                         Project documentation
```

## Environment Configuration

Docker Compose provides defaults for local development:

```text
PostgreSQL:     postgres:5432
Elasticsearch: elasticsearch:9200
Redis:          redis:6379
Kafka:          kafka:29092
Backend:        backend:8080
Frontend:       frontend:80
```

Important environment variables:

```text
SPRING_DATASOURCE_URL
SPRING_DATASOURCE_USERNAME
SPRING_DATASOURCE_PASSWORD
SPRING_ELASTICSEARCH_URIS
SPRING_DATA_REDIS_HOST
SPRING_KAFKA_BOOTSTRAP_SERVERS
```

## Run With Docker

Start the full stack:

```powershell
docker compose up --build
```

Run in the background:

```powershell
docker compose up --build -d
```

Open:

```text
Frontend: http://localhost:5173
Backend:  http://localhost:8080/api
Health:   http://localhost:8080/actuator/health
```

Check containers:

```powershell
docker compose ps
```

View logs:

```powershell
docker compose logs --tail=100 backend
docker compose logs --tail=100 frontend
docker compose logs --tail=100 kafka
```

Stop containers:

```powershell
docker compose down
```

Fresh start with clean volumes:

```powershell
docker compose down -v
docker compose up --build
```

This deletes local PostgreSQL, Redis, and Elasticsearch data.

## Local Frontend Commands

If you want to work on the React app outside Docker:

```powershell
cd frontend
cmd /c npm install
cmd /c npm run dev
cmd /c npm run build
```

PowerShell may block `npm.ps1` depending on execution policy, so `cmd /c npm ...` is the safer Windows command form.

## Local Backend Commands

If you want to build the Spring Boot API outside Docker:

```powershell
cd backend
mvn -q -DskipTests package
mvn spring-boot:run
```

The backend expects PostgreSQL, Elasticsearch, Redis, and Kafka to be reachable unless you override the Spring environment variables.

## Main Pages

```text
/login       Login/register page
/admin       Admin platform control
/dashboard   Recruiter dashboard
/jobs        Job marketplace
/jobs/new    Post job form
/jobs/:id    Job detail
/matches     Candidate matches
```

## API Routes

### Jobs

```text
POST /api/jobs
GET  /api/jobs
GET  /api/jobs/{id}
```

### Applications

```text
POST /api/applications
GET  /api/applications/jobs/{jobId}
```

### Candidates

```text
POST /api/candidates
PUT  /api/candidates/{id}
GET  /api/candidates/{id}
GET  /api/candidates/{id}/matches
```

### Recruiter Dashboard

```text
GET /api/recruiter/dashboard/{recruiterId}
```

### Actuator

```text
GET /actuator/health
GET /actuator/info
GET /actuator/metrics
```

## Verification

The project was verified with:

```powershell
cd backend
mvn -q -DskipTests package
```

```powershell
cd frontend
cmd /c npm run build
```

Expected result:

- React production build succeeds.
- TypeScript compilation succeeds.
- Spring Boot Maven build succeeds.
- Flyway migration is packaged.
- Docker Compose file defines the full local stack.
- README images render from `docs/images`.

## Senior Engineering Signals

- Separate frontend and backend projects.
- Docker Compose reproduces the local environment.
- PostgreSQL stores relational marketplace data.
- Flyway owns database schema migration.
- Hibernate validates schema instead of silently creating it.
- Elasticsearch supports job search indexing.
- Search has database fallback behavior.
- Redis caches recruiter dashboard responses.
- Cache failures do not break core API responses.
- Kafka events decouple marketplace actions from notification processing.
- Candidate matching is separated from job search.
- Application workflow publishes notification events.
- React route guards protect role-specific pages.
- Shared frontend TypeScript models mirror API response shapes.
- API helper modules keep fetch logic out of UI components.
- Demo fallback data keeps the portfolio review experience reliable.

## Notes

This is a portfolio-grade local development system, not a hardened production hiring platform.

Real production deployments should add backend-managed authentication, Spring Security, JWTs, BCrypt password hashing, persisted users and roles, refresh-token rotation, authorization checks for recruiter-owned data, rate limiting, audit logging, structured logs, metrics dashboards, tracing, idempotency keys, outbox-based event publishing, CI/CD, image scanning, secret management, TLS, database backups, and production-grade Kafka/PostgreSQL/Redis/Elasticsearch configurations.

