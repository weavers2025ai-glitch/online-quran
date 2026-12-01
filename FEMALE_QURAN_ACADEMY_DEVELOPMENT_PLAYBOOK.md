# FEMALE_QURAN_ACADEMY_DEVELOPMENT_PLAYBOOK.md

## 1. Product vision

Female Quran Academy is a premium online Quran learning ecosystem for female students, parents, female teachers and academy administrators. The product must feel calm, modest, trustworthy and professionally art-directed while providing real operations: courses, enrollments, scheduling, progress, payments, communication and reporting.

## 2. Architecture

Use one centralized backend and shared contracts across all clients.

```text
female-quran-academy/
  apps/
    web/        Next.js public website, student/parent/teacher portals, admin
    mobile/     Expo React Native Android/iOS app
    desktop/    Tauri Windows app
  packages/
    ui/         Shared design tokens and web components
    api-client/ Typed API client and schemas
    config/     Shared lint, TypeScript and environment config
  supabase/
    migrations/ PostgreSQL schema, grants, RLS, storage policies
    functions/  Edge Functions for privileged workflows
    tests/      RLS and database tests
  docs/         Product, design, security and release documentation
  .agents/skills/ Project skill library
```

## 3. Selected technology stack

- Next.js + React + TypeScript for web, SEO, portals and admin.
- Tailwind CSS with design tokens; CSS first for simple motion.
- Motion for component-level interaction; GSAP ScrollTrigger only for selected cinematic storytelling.
- Supabase PostgreSQL, Auth, Storage and RLS as the central backend.
- Expo React Native for Android/iOS.
- Tauri for Windows desktop; Electron only if a documented requirement forces it.
- Vitest/Jest, Playwright, API tests and Supabase RLS tests.
- GitHub, GitHub Actions and Vercel for delivery.

## 4. Design system

Brand character: premium, modest, serene, scholarly and warm.

- Colour direction: deep emerald/teal, warm ivory, soft gold accents and charcoal text. Final palette must pass contrast checks.
- Typography: elegant serif for display headings, clean sans for UI, Arabic/Quranic text in a properly licensed readable Arabic font.
- Layout: generous whitespace, editorial sections, clear hierarchy, normal-height cinematic banners, complete images at natural aspect.
- Imagery: female teachers/students in modest attire, warm natural light, Quran learning contexts, no distorted hands/faces, no fake testimonials or credentials.
- Motion: calm reveals and micro-interactions; respect reduced motion; never block reading or controls.
- Accessibility: semantic HTML, visible focus, labelled controls, sufficient contrast, keyboard paths and 44px-class touch targets.

## 5. Core domain model

Initial entities:
- profiles: auth-linked user profile and role.
- guardians: parent/guardian records.
- students: child/student records linked to guardians.
- teachers: teacher profile, qualifications, availability and status.
- courses: course catalogue, level, duration and visibility.
- course_sessions: scheduled classes.
- enrollments: student-course enrollment and status.
- attendance: session attendance.
- progress_reports: teacher observations and Quran progress.
- payments: invoices, payment status and provider references.
- messages/notifications: parent/teacher/admin communication records.
- media_assets: approved images/files and storage metadata.
- audit_logs: sensitive action history.

Rules:
- Every exposed table gets grants and RLS together.
- Child and parent files use private storage buckets and signed access.
- Service-role keys stay server-side only.
- No production record is hardcoded in client code.

## 6. API standards

- Typed request/response schemas shared through `packages/api-client`.
- Server-side validation for every mutation.
- Authorization before data access; never rely on hidden UI controls.
- Stable error shape with code, message and field errors where relevant.
- Pagination, filtering and sorting on list endpoints.
- Idempotency for enrollment/payment mutations.
- Audit logs for admin, payment, permission and child-data actions.

## 7. Security standards

- Default deny.
- Roles: super_admin, admin, coordinator, teacher, parent, student, finance.
- RLS policies per operation and role.
- Secure file uploads: type/size validation, private buckets, malware/content review where applicable.
- Rate limiting on auth, enrollment, messaging and payment endpoints.
- Secrets only in approved environment stores; never in chat, code or client bundles.
- Privacy by design for children: collect minimum data, restrict exports, log access.

## 8. Responsive and accessibility standards

- Mobile-first layouts with tested breakpoints.
- No horizontal overflow at mobile widths.
- Keyboard-only completion for critical journeys.
- Screen-reader labels for icon controls and form errors.
- Reduced-motion alternatives for cinematic effects.
- Performance budgets for hero media and JavaScript.

## 9. Testing standards

Before a major delivery:
- Typecheck and lint pass.
- Unit/integration tests for business rules.
- API contract and authorization deny tests.
- Supabase migration and RLS tests.
- Playwright critical journeys: enquiry, enrollment, login, portal access, admin CRUD.
- Accessibility checks: keyboard, contrast, labels, focus.
- Visual preflight: desktop/mobile screenshots compared with the approved direction.
- Security review for auth, uploads, payments and exports.

No test is marked passed without command output or recorded evidence.

## 10. Deployment standards

- Separate development, staging and production environments.
- Preview deployments before production.
- CI gates for typecheck, lint, tests and build.
- Database migrations reviewed and reversible where practical.
- Production smoke test after deploy.
- Rollback plan and backup restore drill before launch.

## 11. Development phases

Phase 0 — Readiness: skills, playbook, validation, stack and blockers. Completed in this package.

Phase 1 — Foundation: monorepo, design tokens, Next.js shell, Supabase schema draft, auth/role model, test harness.

Phase 2 — Public website: premium cinematic marketing site, course pages, enquiry flow, SEO and accessibility.

Phase 3 — Portals and admin: student/parent/teacher portals, admin CRUD, scheduling, attendance, progress and reports.

Phase 4 — Payments and communication: invoices, payment provider, notifications, messaging and exports.

Phase 5 — Mobile: Expo app for parent/student/teacher journeys, push notifications and EAS builds.

Phase 6 — Windows desktop: Tauri admin/teacher app, installer, signing and updates.

Phase 7 — Hardening and launch: security audit, performance, backups, monitoring, content approval and production release.

## 12. Quality acceptance criteria

- The surface looks professionally art-directed, not template-generated.
- Every control works or is clearly marked unavailable with a reason.
- No fake data is presented as real academy data.
- Child/parent data is protected by server and database authorization.
- Mobile layouts are usable without overlap or clipped text.
- Tests and visual checks have evidence.
- Live links are verified after deployment.
