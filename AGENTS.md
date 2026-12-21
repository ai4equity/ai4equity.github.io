# AGENTS.md

Guidance for AI coding agents working on this Next.js personal portfolio site.

## Quick Commands

```bash
npm run dev          # Start dev server (localhost:3000)
npm run format       # Format with Prettier + Biome (run before committing)
npm run lint         # Biome linting
npm run type-check   # TypeScript checking
npm test             # Vitest tests
npm run build        # Production build + static export
```

**File-scoped (faster feedback):**

```bash
npx tsc --noEmit path/to/file.tsx           # Type check single file
npx biome check path/to/file.tsx            # Lint single file
npm test -- ComponentName                    # Test single component
```

## Project Structure

```
app/                  → Pages, layouts, global CSS
app/styles/           → Modular CSS (tokens, base, components, layout, pages)
src/components/       → React components (organized by feature)
src/data/             → Static data (resume, projects, contact)
src/hooks/            → Custom React hooks
content/writing/      → Blog posts (Markdown with frontmatter)
src/data/writing.ts   → External writing links shown on `/writing`
public/images/        → Images and favicons
docs/                 → Documentation
```

## Code Style

**Do:**

- Use TypeScript strict mode, functional components with hooks
- Style with CSS custom properties in `app/styles/` (tokens in `tokens/`, components in `components/`)
- Keep components small and focused
- Use existing patterns from similar components
- Mark client components with `'use client'`
- Follow conventional commits: `feat:`, `fix:`, `chore:`, `docs:`
- Run `npm run format` before committing (CI enforces this)

**Don't:**

- Add new dependencies without clear need
- Create god components or monolithic files
- Hard-code colors—use CSS variables (`var(--color-*)`)
- Skip type annotations on function parameters
- Commit without running `npm run format` first

## Git Workflow

- Create a topic branch for every task; never commit or push directly to `main`
- Make small, frequent conventional commits as you go (e.g., `feat:`, `fix:`, `refactor:`)
- Push to your remote branch after every commit to keep it in sync
- Land changes on `main` by merging GitHub PRs with conventional-commit titles (deploys trigger automatically from these merges)
- If multiple PRs need to land together, open an integration branch PR; do not locally merge into `main`
- Treat `main` as protected: force-pushes and history rewrites require explicit user approval

## Revision Record (Standing Instruction)

Read [CHANGELOG.md](./CHANGELOG.md) at the start of each website revision task.
Whenever a revision is completed, maintain that file as part of the task without
waiting for a separate reminder from the user.

- Use the actual revision date in **America/New_York**, with newest dates first.
  Group related changes under the same date and preserve earlier entries.
- Record what changed, the affected pages or files, the relevant validation
  results, and the actual publication status. Include PR, commit, and deployment
  links when available. Keep entries concise and useful to the website owner.
- Distinguish **local only**, **pending deployment**, **deployed and verified**,
  **blocked**, and **documentation only** as appropriate. Never mark a revision
  deployed solely because a commit was pushed or a PR was merged.
- After an authorized deployment, check the GitHub Pages workflow and the
  affected live page or asset. Update the same entry with the confirmed outcome;
  if deployment is blocked, record the blocker instead of claiming completion.
- For a user-visible website revision, update the shared footer's **Last update**
  date and its existing test to the revision date in the same change. Keep the
  date fixed to the actual revision; do not make it advance on every page visit.
  Documentation-only bookkeeping does not change the footer date.
- Record the revision before the final handoff. A follow-up documentation commit
  may capture results learned after deployment; it does not need its own new
  changelog entry. Do not create a recursive chain of entries for log maintenance.
- Respect the user's requested scope, including requests to keep changes local.
  Keep credentials and other secrets out of the log.

## Tech Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Biome · Vitest

## Key Patterns

- **Theming**: `data-theme` attribute on `<html>`, persisted to `window.localStorage` in client code/tests to avoid Node runtime globals leaking into browser-only paths
- **Static export**: `output: 'export'` for GitHub Pages—no server features
- **Canonical/export URLs**: When generating absolute URLs for metadata, RSS, sitemap, or schema, match `trailingSlash: true` output (`/about/`, `/writing/post-slug/`) instead of non-canonical no-slash variants; file-like routes such as `/feed.xml` and `/sitemap.xml` stay file-like
- **Page metadata**: Route-level `metadata` exports and `generateMetadata` should override `openGraph` and `twitter`, not just `title`/`description`, otherwise subpages inherit the homepage share card from `app/layout.tsx`; for `app/not-found.tsx`, omit `openGraph.url` because there is no stable canonical 404 route in the static export
- **Theme images**: Use `ThemePortrait` component for light/dark variants
- **Profile copy**: Keep role/bio updates in sync across `src/components/Template/Hero.tsx`, `app/layout.tsx` metadata, `src/data/about.ts`, and `src/data/resume/work.ts` so homepage copy, SEO, schema, and resume stay aligned
- **Long-form markdown pages**: Prefer a dedicated renderer component that can parse markdown into semantic sections instead of styling raw headings globally; if `markdown-to-jsx` causes dev/runtime issues in App Router, a `'use client'` boundary may still be required even without hooks. Preserve stable heading ids when converting markdown headings so deep links and `scroll-margin-top` behavior keep working, prefer a shared helper over duplicating slug logic in each page component, and expose those anchors in the UI with section nav or self-links if readers are expected to use them
- **Blog posts**: Markdown files in `content/writing/` with frontmatter (title, date, description); slug derived from filename
- **Writing page**: Add external links in `src/data/writing.ts` and keep dated entries sorted newest first; local posts still live in `content/writing/`
- **Grants**: Keep award details aligned between `src/data/projects.ts` and the Funded Work section in `src/data/about.ts`. Use title case for project titles. Begin card descriptions with the role (for example, `Co-PI role (Education Lead).`), without a citation-style author prefix. About entries follow the existing order: project title, role, funder, date range, then `Total award` without a colon. Grant cards use topic-specific illustrations in `public/images/projects/`; follow that established visual pattern when adding an entry.
- Both grant lists preserve source order. Insert each award by start date, newest first, and use `featured: true` for the Funded Projects section.
- Enter each award in whole dollars in `award`. The card displays this amount automatically. Total funding includes both Funded Projects and Additional Support. Update the expected total in `app/__tests__/projects.test.tsx` when adding grants.
- The Grants page uses the A3 tabletop print series in `public/images/projects/editorial/tabletop/`. Show project-specific materials from above on a gold surface with teal and cream accents. Keep the images free of people, text and decorative sparkles. Check the 16:10 crop and describe each illustration in `imageAlt`.
- **Unlisted downloads**: When asked to host a file without displaying it on the website, place it in `public/files/` and do not add page, navigation, or sitemap links. Verify the deployed download matches the supplied file and provide its direct URL. These files are publicly accessible, not private.

## Testing

Tests live in `__tests__/` directories adjacent to the code they test. Run `npm test` before committing.

```bash
npm test                        # Run all tests
npm test -- --watch             # Watch mode
npm test -- ComponentName       # Run specific test
```

## Further Reading

- [README.md](./README.md) — Setup and deployment
- [CHANGELOG.md](./CHANGELOG.md) — Dated website revisions and verified deployment history
- [docs/adapting-guide.md](./docs/adapting-guide.md) — Guide for forking and customizing
- [docs/design-goals.md](./docs/design-goals.md) — Architecture principles
- [docs/contributing.md](./docs/contributing.md) — Contribution guidelines

## Maintaining This Document

When creating a PR, audit this file and make small, targeted improvements based on your learnings—new patterns discovered, outdated references, or missing guidance that would have helped.
