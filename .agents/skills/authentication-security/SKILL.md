---
name: female-quran-academy-authentication-security
description: Protect accounts, children, parents, teachers and academy data.
license: Project-internal
---

# Authentication & Security

## Skill purpose
Protect accounts, children, parents, teachers and academy data.

Female Quran Academy brand guardrail: premium, modest, calm and trustworthy; elegant typography; warm natural light; real learning contexts; no fake testimonials, fake statistics or placeholder claims; protect children and parents by default.

## When to use it
For auth, roles, uploads, payments, messaging and privacy features.

## Required knowledge
- Supabase Auth
- RBAC
- RLS
- session security
- secure uploads
- privacy

## Recommended tools and local skills
- security-audit
- cloud-security
- ai-security

## Official documentation
- https://supabase.com/docs
- https://supabase.com/docs/guides/api/securing-your-api

## Implementation workflow
- 1. Define roles and permissions
- 2. Enforce server-side and RLS
- 3. Validate uploads
- 4. Log sensitive actions

## Best practices
- Default deny
- Service keys server-only
- Child data minimization

## Common mistakes
- Hiding buttons as security
- Public child files
- Weak password/session handling

## Testing requirements
- Auth deny tests
- Upload abuse tests
- Security audit checklist

## Expected output
Threat-aware auth design and security test evidence.

## Readiness rule
Do not mark this skill VALIDATED in SKILL_READINESS_REPORT.md unless the relevant workflow has been exercised and evidence is recorded in validation/VALIDATION_RESULTS.md.
