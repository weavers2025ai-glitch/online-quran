# VALIDATION_RESULTS.md

Validation fixtures in this folder are test-only and must not be used as production academy data.

- PASS: Design HTML has one H1
- PASS: Design HTML has landmarks
- PASS: Form controls have labels
- PASS: CSS has mobile breakpoint
- PASS: CSS has focus-visible state
- PASS: CSS has reduced-motion fallback
- PASS: No lorem ipsum placeholder
- PASS: Database relationship query
- PASS: Database duplicate enrollment blocked
- PASS: Mobile and desktop JSON configs parse
- PASS: Node API and RBAC tests pass

## Blocked validations

- Live Supabase Auth/RLS: BLOCKED until a Supabase project and secure credentials exist.
- Android/iOS store builds: BLOCKED until Expo/store accounts, signing and EAS setup exist.
- Signed Windows installer: BLOCKED until Rust/Windows build tooling and code signing exist.
- Production imagery: RESEARCHED only until approved academy photography or generation briefs are supplied.
