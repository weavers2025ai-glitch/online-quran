# Female Quran Academy — Pre-Development Readiness Package

Repository: https://github.com/weavers2025ai-glitch/online-quran

This package prepares the Female Quran Academy ecosystem before full product development. It contains the project skill library, readiness matrix, development playbook, validation exercises and next-phase plan.

## Deliverables
- `SKILL_READINESS_REPORT.md` — discovered, acquired, configured, validated and blocked skills.
- `FEMALE_QURAN_ACADEMY_DEVELOPMENT_PLAYBOOK.md` — architecture, stack, standards and quality gates.
- `.agents/skills/` — 17 project-specific skills for design, engineering, security, testing and deployment.
- `validation/` — practical exercises and evidence. Sample records there are test fixtures only, not production data.
- `NEXT_PHASE_MASTER_PLAN.md` — the build sequence after this checkpoint.

## Selected stack
- Web: Next.js + React + TypeScript + Tailwind CSS.
- Motion: CSS first, Motion for UI interaction, GSAP ScrollTrigger only for selected cinematic storytelling.
- Backend/data: Supabase PostgreSQL, Auth, Storage, RLS and Edge Functions where needed.
- Mobile: React Native with Expo and EAS.
- Windows: Tauri first; Electron only if a proven native requirement cannot be met by Tauri.
- Testing: Vitest/Jest, Playwright, API tests, RLS tests, accessibility and security checks.
- Delivery: GitHub, GitHub Actions, Vercel for web, Supabase environments, monitored releases.

## Current readiness
Ready to start Phase 1: design system, web foundation, database schema and admin/portal architecture.

Not yet ready for production launch, app-store submission or signed Windows distribution until the missing accounts, credentials, content and build toolchains listed in `SKILL_READINESS_REPORT.md` are provided or installed.
