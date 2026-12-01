---
name: female-quran-academy-windows-desktop-development
description: Build the Windows desktop app, preferably with Tauri and Electron as fallback.
license: Project-internal
---

# Windows Desktop Development

## Skill purpose
Build the Windows desktop app, preferably with Tauri and Electron as fallback.

Female Quran Academy brand guardrail: premium, modest, calm and trustworthy; elegant typography; warm natural light; real learning contexts; no fake testimonials, fake statistics or placeholder claims; protect children and parents by default.

## When to use it
For admin/teacher desktop workflows and offline-friendly operations.

## Required knowledge
- Tauri
- Electron fallback
- Windows installers
- secure local storage
- auto-updates

## Recommended tools and local skills
- project skill created because no direct local desktop skill was found

## Official documentation
- https://tauri.app/start/
- https://v2.tauri.app/distribute/windows-installer/
- https://www.electronjs.org/docs/latest/

## Implementation workflow
- 1. Choose Tauri unless native Electron needs dominate
- 2. Design desktop shell and IPC boundaries
- 3. Plan signing and updates
- 4. Build on Windows or CI Windows runner

## Best practices
- Least-privilege file access
- Signed installers
- No secrets in local plain text

## Common mistakes
- Claiming MSI from Linux
- Unsigned installer for production
- Broad filesystem permissions

## Testing requirements
- Windows installer smoke test
- Update channel test
- Offline/online sync test

## Expected output
Desktop shell specification and installer evidence when toolchain exists.

## Readiness rule
Do not mark this skill VALIDATED in SKILL_READINESS_REPORT.md unless the relevant workflow has been exercised and evidence is recorded in validation/VALIDATION_RESULTS.md.
