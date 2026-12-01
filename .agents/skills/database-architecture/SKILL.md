---
name: female-quran-academy-database-architecture
description: Design the PostgreSQL/Supabase schema for students, teachers, courses and operations.
license: Project-internal
---

# Database Architecture

## Skill purpose
Design the PostgreSQL/Supabase schema for students, teachers, courses and operations.

Female Quran Academy brand guardrail: premium, modest, calm and trustworthy; elegant typography; warm natural light; real learning contexts; no fake testimonials, fake statistics or placeholder claims; protect children and parents by default.

## When to use it
Before creating tables, migrations, storage buckets or reporting views.

## Required knowledge
- PostgreSQL schema design
- indexes
- migrations
- RLS
- backups

## Recommended tools and local skills
- database-designer
- database-schema-designer
- sql-database-assistant

## Official documentation
- https://www.postgresql.org/docs/
- https://supabase.com/docs
- https://supabase.com/docs/guides/database/postgres/row-level-security
- https://supabase.com/docs/guides/storage/security/access-control

## Implementation workflow
- 1. Model entities and relationships
- 2. Add constraints and indexes
- 3. Enable RLS and grants together
- 4. Write allow/deny tests

## Best practices
- One centralized backend
- RLS on every exposed table
- Private buckets for child/parent files

## Common mistakes
- Public tables without RLS
- Service key in client code
- No migration rollback plan

## Testing requirements
- Migration dry run
- RLS allow/deny tests
- Backup restore drill

## Expected output
Schema, migrations, RLS policies and data dictionary.

## Readiness rule
Do not mark this skill VALIDATED in SKILL_READINESS_REPORT.md unless the relevant workflow has been exercised and evidence is recorded in validation/VALIDATION_RESULTS.md.
