# SKILL_READINESS_REPORT.md

Project: Female Quran Academy
Repository: https://github.com/weavers2025ai-glitch/online-quran
Checkpoint date: 2026-12-02

## Environment inspected

- Muse system skill directories: 57.
- Muse custom skill directories before this project master skill: 965; Female Quran Academy master skill added under `~/workspace/custom-skills/female-quran-academy/`.
- System connector directories: 209. Custom connector directories: 0.
- Connected/relevant connectors verified from local context: GitHub and Vercel are connected; Canva is connected. Supabase has no Muse connector in the connector search results, so Supabase must be integrated through its official API/CLI after project credentials are supplied through a secure flow.
- Runtime: Ubuntu 24.04.5 LTS, Node.js v24.22.1, npm 10.9.4, Bun 1.4.4, Python 3.12.3, Git 2.43.0, GitHub CLI 2.102.0, SQLite 3.45.1, FFmpeg 8.1.2.
- Missing local tools: pnpm, Yarn, Docker, Java, Flutter/Dart, .NET, Rust/Cargo, Go, PostgreSQL client, ImageMagick, Supabase CLI, EAS CLI and Tauri CLI.
- GitHub note: the GitHub connector is connected, but repository creation through the connector previously failed with an integration permission error; the `online-quran` repository was created and verified through the user's signed-in Chrome.

## Status definitions

- NOT DISCOVERED: no suitable skill or tool found.
- RESEARCHED: source and requirements inspected; not yet configured or tested.
- ACQUIRED: skill/tool is available in this Muse environment.
- CONFIGURED: project-specific instructions or configuration created.
- VALIDATED: the relevant workflow was exercised and evidence is recorded.
- BLOCKED: cannot complete validation until a named dependency, account, credential or toolchain exists.

## Skill readiness matrix

| Category | Required skill | Source | Availability | Installation status | Validation status | Required tools | Missing dependencies | Project usage |
|---|---|---|---|---|---|---|---|---|
| Creative direction | Premium art direction and design intelligence | Local skills: `premium`, `ui-ux-pro-max`, `web_design_build`; project skill `creative-direction` | Available | ACQUIRED + CONFIGURED | VALIDATED for design exercise | Browser/visual preflight, image tools | Real academy photos/content for production | Brand direction, hero and section design |
| UI/UX | Design systems, journeys, responsive UX | Local skills: `ui-design-system`, `ux-researcher-designer`, `better-accessibility`; project skill `premium-ui-ux` | Available | ACQUIRED + CONFIGURED | VALIDATED for responsive exercise | Browser, accessibility checks | Final content and user research inputs | Public site, portals, admin flows |
| Cinematic frontend | GSAP/Lenis/Motion patterns | Local skills: `cinematic-gsap-lenis-motion-system`, `gsap`, `better-motion`; project skill `cinematic-web-design` | Available | ACQUIRED + CONFIGURED | VALIDATED for static motion pattern | Node, browser | Production media assets | Hero reveals, storytelling, micro-interactions |
| Frontend | Next.js/React/TypeScript/Tailwind | Local skills: `senior-frontend`, `tailwindcss`; project skill `frontend-development` | Available | ACQUIRED + CONFIGURED | VALIDATED for component exercise | Node, npm/Bun | None for Phase 1 | Website, portals, admin web |
| Backend | Node APIs, validation, contracts | Local skills: `senior-backend`, `api-design-reviewer`; project skill `backend-development` | Available | ACQUIRED + CONFIGURED | VALIDATED for sample API exercise | Node | Production Supabase project | Course/enrollment/scheduling APIs |
| Database | PostgreSQL/Supabase schema, RLS, storage | Local skills: `database-designer`, `database-schema-designer`; project skill `database-architecture` | Skill available; Supabase project not connected | CONFIGURED | VALIDATED for relational model exercise; BLOCKED for live Supabase RLS | Supabase CLI/project, PostgreSQL | Supabase project credentials via secure flow; Supabase CLI; psql | Central data model, RLS, storage |
| API | Shared contracts for web/mobile/desktop | Local skills: `api-design-reviewer`, `api-test-suite-builder`; project skill `api-development` | Available | ACQUIRED + CONFIGURED | VALIDATED for sample contract exercise | Node | Production API host | Typed clients for all apps |
| Mobile | React Native/Expo/EAS | Local skill: `senior-mobile`; project skill `mobile-development` | Skill available; build toolchain incomplete | CONFIGURED | BLOCKED for store builds | Expo account, EAS CLI, Apple/Google developer accounts | EAS CLI not installed; Java/Android SDK absent; store accounts/signing not provided | Android/iOS student, parent, teacher apps |
| Windows desktop | Tauri/Electron packaging | No direct local desktop skill found; project skill `windows-desktop-development` created | Project skill available; toolchain incomplete | CONFIGURED | BLOCKED for installer build | Rust, Windows build tools/WebView2, signing certificate | Rust/Cargo absent; Windows runner/signing not provided | Windows admin/teacher app |
| Admin dashboard | SaaS admin, CRUD, charts, exports | Local skills: `admin_panel_design`, `metrics-dashboard`, `saas-scaffolder`; project skill `admin-dashboard` | Available | ACQUIRED + CONFIGURED | VALIDATED for CRUD interface exercise | Node, browser | Real academy operations data | Admin CMS, students, teachers, courses, reports |
| Auth/security | RBAC, RLS, secure uploads, privacy | Local skills: `security-audit`, `cloud-security`; project skill `authentication-security` | Available | ACQUIRED + CONFIGURED | VALIDATED for RBAC exercise; BLOCKED for live auth | Supabase Auth/RLS, security tests | Supabase project; production secrets via secure flow | Child/parent data protection |
| QA/testing | Unit, API, E2E, accessibility, performance | Local skills: `playwright-pro`, `aif-qa`, `accessibility-test-plan`; project skill `software-testing` | Available | ACQUIRED + CONFIGURED | VALIDATED for local test harness | Node, Python, Playwright for full E2E | Playwright browser install for full E2E in app phase | Release gates and evidence |
| DevOps | GitHub, CI/CD, Vercel, monitoring | Local skills: `senior-devops`, `ci-cd-pipeline-builder`, `github_pages_publishing`; project skill `deployment-devops` | Available | ACQUIRED + CONFIGURED | RESEARCHED; live deploy not part of this checkpoint | GitHub, Vercel, GitHub Actions | Domain/DNS and production env approval | Environments, releases, rollback |
| SEO/accessibility | Technical SEO, WCAG, Core Web Vitals | Local skills: `seo-audit`, `better-accessibility`, `accessibility-audit`; project skills `seo-optimization`, `accessibility` | Available | ACQUIRED + CONFIGURED | VALIDATED for semantic/accessibility exercise | Browser, performance tools | Final public content | Discoverability and inclusive UX |
| Visual generation | Cinematic imagery and optimization | Muse media tools, `image_search`, Canva connector, project skill `image-generation` | Available | ACQUIRED + CONFIGURED | RESEARCHED for production imagery | Image generation/editing, FFmpeg | Approved academy photography or generation briefs | Hero/course imagery, responsive media |

## Skills discovered

The strongest local matches inspected were: `premium`, `ui-ux-pro-max`, `cinematic-gsap-lenis-motion-system`, `senior-frontend`, `senior-backend`, `database-designer`, `senior-mobile`, `admin_panel_design`, `security-audit`, `playwright-pro`, `senior-devops`, `seo-audit`, `github_pages_publishing`, `web_design_build`, `visual_delivery_preflight` and `aura-asset-images`.

No direct local skill was found for Tauri/Electron Windows desktop development, so a project-specific desktop skill was created and the build remains blocked until Rust/Windows tooling exists.

## Skills created for this project

Created 17 project skills in `.agents/skills/`: creative-direction, premium-ui-ux, cinematic-web-design, frontend-development, backend-development, database-architecture, api-development, mobile-development, windows-desktop-development, admin-dashboard, authentication-security, animation-motion-design, image-generation, accessibility, seo-optimization, software-testing and deployment-devops.

Created one Muse master custom skill: `~/workspace/custom-skills/female-quran-academy/SKILL.md`.

## Technology stack selected

- Web and portals: Next.js, React, TypeScript, Tailwind CSS.
- Motion: CSS transitions first; Motion for component interaction; GSAP ScrollTrigger only for selected cinematic sections.
- Backend: Supabase PostgreSQL with Auth, Storage, RLS and Edge Functions only where server-side privileged work is required.
- Mobile: Expo React Native with EAS profiles.
- Desktop: Tauri first for smaller secure Windows builds; Electron fallback only with a documented native requirement.
- Testing: Vitest/Jest, Playwright, API contract tests, Supabase RLS tests, accessibility checks and security review.
- Deployment: GitHub + GitHub Actions + Vercel for web; Supabase managed environments; monitored releases with rollback.

## Missing tools, credentials and approvals

Required before production data or store/desktop release:
- Supabase project and secure credential setup.
- Domain/DNS decision and production environment approval.
- Real academy content: courses, teachers, pricing, policies, contact details, photos and legal/privacy text.
- Payment provider decision if fees are collected online.
- Email/WhatsApp provider decision for parent notifications.
- Expo account, Apple Developer Program and Google Play Developer accounts for store builds.
- Rust/Windows build environment and code-signing certificate for Windows installers.
- Approval before any paid service, purchase or external account change.

## Readiness conclusion

Ready for Phase 1 development: design system, Next.js foundation, Supabase schema design, admin/portal architecture and test harness.

Not ready to claim production launch, live Supabase security, app-store builds or signed Windows installers until the blocked dependencies above are cleared and revalidated.
