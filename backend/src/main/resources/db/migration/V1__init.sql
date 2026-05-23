CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE recruiters (
    id UUID PRIMARY KEY,
    company_name VARCHAR(160) NOT NULL,
    contact_email VARCHAR(160) NOT NULL UNIQUE,
    created_at TIMESTAMPTZ NOT NULL
);

CREATE TABLE candidates (
    id UUID PRIMARY KEY,
    full_name VARCHAR(160) NOT NULL,
    headline VARCHAR(220) NOT NULL,
    location VARCHAR(120) NOT NULL,
    desired_salary INTEGER,
    open_to_remote BOOLEAN NOT NULL,
    created_at TIMESTAMPTZ NOT NULL,
    updated_at TIMESTAMPTZ NOT NULL
);

CREATE TABLE candidate_skills (
    candidate_id UUID NOT NULL REFERENCES candidates(id) ON DELETE CASCADE,
    skill VARCHAR(80) NOT NULL,
    PRIMARY KEY (candidate_id, skill)
);

CREATE TABLE jobs (
    id UUID PRIMARY KEY,
    recruiter_id UUID NOT NULL REFERENCES recruiters(id),
    title VARCHAR(180) NOT NULL,
    description TEXT NOT NULL,
    location VARCHAR(120) NOT NULL,
    workplace_type VARCHAR(30) NOT NULL,
    min_salary INTEGER,
    max_salary INTEGER,
    status VARCHAR(30) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL,
    updated_at TIMESTAMPTZ NOT NULL
);

CREATE TABLE job_skills (
    job_id UUID NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
    skill VARCHAR(80) NOT NULL,
    PRIMARY KEY (job_id, skill)
);

CREATE TABLE applications (
    id UUID PRIMARY KEY,
    job_id UUID NOT NULL REFERENCES jobs(id),
    candidate_id UUID NOT NULL REFERENCES candidates(id),
    cover_letter TEXT,
    status VARCHAR(30) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL,
    updated_at TIMESTAMPTZ NOT NULL,
    UNIQUE (job_id, candidate_id)
);

CREATE INDEX idx_jobs_recruiter_status ON jobs(recruiter_id, status);
CREATE INDEX idx_applications_job_status ON applications(job_id, status);
CREATE INDEX idx_candidates_location ON candidates(location);

INSERT INTO recruiters (id, company_name, contact_email, created_at)
VALUES ('11111111-1111-1111-1111-111111111111', 'Northstar Talent Cloud', 'talent@northstar.example', now());

INSERT INTO candidates (id, full_name, headline, location, desired_salary, open_to_remote, created_at, updated_at)
VALUES
('22222222-2222-2222-2222-222222222222', 'Amina Patel', 'Senior backend engineer', 'Cape Town', 120000, true, now(), now()),
('33333333-3333-3333-3333-333333333333', 'Jordan Kim', 'Frontend platform engineer', 'Remote', 105000, true, now(), now());

INSERT INTO candidate_skills (candidate_id, skill)
VALUES
('22222222-2222-2222-2222-222222222222', 'Java'),
('22222222-2222-2222-2222-222222222222', 'Kafka'),
('22222222-2222-2222-2222-222222222222', 'PostgreSQL'),
('33333333-3333-3333-3333-333333333333', 'React'),
('33333333-3333-3333-3333-333333333333', 'TypeScript');

INSERT INTO jobs (id, recruiter_id, title, description, location, workplace_type, min_salary, max_salary, status, created_at, updated_at)
VALUES
('44444444-4444-4444-4444-444444444444', '11111111-1111-1111-1111-111111111111', 'Senior Java Platform Engineer', 'Build high-throughput marketplace services with Spring Boot, Kafka, PostgreSQL, Redis, and Elasticsearch.', 'Cape Town', 'HYBRID', 95000, 140000, 'OPEN', now(), now()),
('55555555-5555-5555-5555-555555555555', '11111111-1111-1111-1111-111111111111', 'React Product Engineer', 'Own recruiter dashboard workflows with React, TypeScript, data-heavy UI, and design systems.', 'Remote', 'REMOTE', 85000, 125000, 'OPEN', now(), now());

INSERT INTO job_skills (job_id, skill)
VALUES
('44444444-4444-4444-4444-444444444444', 'Java'),
('44444444-4444-4444-4444-444444444444', 'Kafka'),
('44444444-4444-4444-4444-444444444444', 'PostgreSQL'),
('55555555-5555-5555-5555-555555555555', 'React'),
('55555555-5555-5555-5555-555555555555', 'TypeScript');

