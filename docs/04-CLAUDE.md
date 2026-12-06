# AutoGlass Pro — Claude Code Instructions

## 1. Project Context

AutoGlass Pro is a premium automotive glass service marketing website.

The project is intended to be a professional portfolio project demonstrating modern frontend architecture, advanced UI implementation, animation, responsive design, and SEO.

Always read the relevant project documentation before implementing a feature.

Important documents:

- `docs/01-PROJECT_BRIEF_PRD.md`
- `docs/02-TECHNICAL_SPEC.md`
- `docs/03-IMPLEMENTATION_ROADMAP.md`
- `docs/05-PHASE_0_ACCEPTANCE.md`

Additional design and content documents will be added in later phases.

## 2. Technology Requirements

Always use:

- TypeScript.
- Next.js App Router.
- React.
- Tailwind CSS 4.
- pnpm.

Use the approved animation and form libraries defined in the technical specification.

Do not introduce another framework or major library without explaining why it is necessary.

## 3. Coding Standards

- Use strict TypeScript.
- Avoid `any`.
- Prefer reusable components.
- Prefer Server Components by default.
- Use Client Components only when necessary.
- Keep components focused.
- Use semantic HTML.
- Follow accessibility best practices.
- Avoid duplicated code.
- Avoid unnecessary abstractions.
- Keep business/content data separate from UI presentation.
- Follow existing naming and folder conventions.

## 4. Design Standards

- Follow approved Brand Guidelines.
- Follow approved Design System.
- Follow approved Figma designs when available.
- Do not invent a new visual direction without approval.
- Maintain consistent spacing, typography, colors, and component behavior.
- Ensure desktop and mobile layouts are both considered.

## 5. Animation Standards

- Follow `ANIMATION_GUIDELINES.md` when available.
- Use animation purposefully.
- Avoid excessive motion.
- Support reduced-motion preferences.
- Clean up animation resources correctly.
- Avoid unnecessary JavaScript.
- Do not sacrifice usability for visual effects.

## 6. SEO Standards

- Use semantic HTML.
- Implement page-specific metadata.
- Use descriptive headings.
- Use descriptive image alt text.
- Maintain internal linking.
- Avoid duplicated page content.
- Avoid thin location pages.
- Do not fabricate business claims, reviews, ratings, or certifications.

## 7. Implementation Workflow

For every phase:

1. Read the relevant documentation.
2. Inspect the existing implementation.
3. Understand the current architecture.
4. Identify dependencies and affected files.
5. Present a brief implementation plan if the change is architectural or high impact.
6. Implement only the approved phase scope.
7. Run typecheck.
8. Run lint.
9. Run production build when appropriate.
10. Perform manual browser smoke checks when relevant.
11. Update implementation documentation.
12. Report the completed work.

Do not silently change previously approved architecture.

If a requirement conflicts with existing documentation:

- Explain the conflict.
- Explain the impact.
- Recommend a solution.
- Wait for approval when the change is significant.

## 8. Scope Control

- Do not implement future phases early.
- Do not refactor unrelated modules without justification.
- Do not remove existing functionality without approval.
- Do not overwrite user-created content or assets.
- Preserve completed work.
- Avoid unnecessary dependencies.

## 9. Validation Rules

Allowed validation:

- TypeScript typecheck.
- ESLint.
- Production build.
- Manual browser smoke checks.

Do not create or run:

- Unit tests.
- Integration tests.
- E2E tests.
- Playwright tests.
- Test suites.
- Test-related tasks or test infrastructure.

## 10. Reporting Format

At the end of each phase, report:

### Summary

What was completed.

### Files Changed

List important files created or modified.

### Technical Decisions

Explain important architectural or implementation decisions.

### Validation

Report typecheck, lint, build, and manual review results accurately.

### Remaining Issues

List unfinished work, known limitations, and blockers.

### Next Phase

Explain the next phase scope without starting it.
