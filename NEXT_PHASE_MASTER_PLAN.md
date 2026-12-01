# NEXT_PHASE_MASTER_PLAN.md

## Immediate next phase: Phase 1 Foundation

Goal: create the production foundation without pretending blocked services are live.

1. Create the monorepo structure for web, mobile, desktop, shared packages and Supabase.
2. Build the design token system and premium homepage direction for approval before rolling it across pages.
3. Draft the Supabase schema, grants, RLS policies and storage buckets in migrations.
4. Build the Next.js app shell with public routes, auth routes and role-based portal shells.
5. Add typed API client contracts for courses, enrollments, sessions and progress.
6. Add test harness: typecheck, lint, unit tests, API tests, RLS test plan and Playwright smoke tests.
7. Prepare staging deployment path and environment checklist.

## Decisions needed from the user before production build-out

- Academy legal/brand details: exact name, logo, contact details, course list, teacher details, pricing and policies.
- Supabase project creation/credential route through secure setup.
- Domain name and hosting approval.
- Payment provider if online fees are required.
- Whether mobile/desktop should launch with the website or after web portals are stable.

## Blocked until external setup

- Live Supabase Auth/RLS validation: needs Supabase project.
- Android/iOS store builds: need Expo/store accounts and signing.
- Signed Windows installer: needs Rust/Windows build environment and code signing.
