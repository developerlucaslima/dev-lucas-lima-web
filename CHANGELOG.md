# Changelog

Notable changes to the portfolio, newest first. Each release lists `Added`, `Changed`, `Fixed`, and `Removed`.

## [Unreleased]

### Added

- PF-E00-T01: `CLAUDE.md`, the native Fradelli agents, and `docs/agents/repository-map.json`, which connect the repository to the Fradelli playbook.
- PF-E00-T01: local brand logos in `src/components/shared/brand-icon/`, with their licenses in `docs/DESIGN-SYSTEM-PORTFOLIO.md`.
- PF-E00-T02: `docs/ARCHITECTURE.md`, a skip link, a footer, and a button that changes the skills layout.
- PF-E02-T01: one URL per language (`/en` and `/pt`), with canonical and `hreflang` links, `sitemap.xml`, and `robots.txt`.
- PF-E02-T01: the contact form accepts 3 messages in 10 minutes from the same network address.

### Changed

- PF-E00-T01: `@fradelli/ui` goes from `0.5.0` on GitHub Packages to `0.9.0` on public npm; CI installs it without a token.
- PF-E00-T01: text uses IBM Plex Sans and headings use Figtree, following the Kaizen style guide.
- PF-E00-T01: icons, Textarea, Tooltip, and Toast come from `@fradelli/ui`; surfaces use package tokens instead of glass.
- PF-E00-T01: the toast shows at the bottom right, where the package places it.
- PF-E00-T01: `AGENTS.md`, the pull request template, and the design system document are in English.
- PF-E00-T01: cards use the solid surface and `CardTitle`, links use the package `Button`, the experience details use `Collapsible`, and controls keep the arrow cursor.
- PF-E00-T01: `zod` goes to 4 and `@hookform/resolvers` to 5.
- PF-E00-T02: Server Actions live in their features, and `structure:check` rejects imports of `src/app` from other folders.
- PF-E00-T02: every section uses `SectionHeader` and has an accessible name; the page has `header`, `main`, and `footer`.
- PF-E02-T01: `/` redirects to the visitor's language, and the language selector uses links.
- PF-E02-T01: the pages are static and refresh once a day.

### Fixed

- PF-E00-T01: security advisories in `next`, `zod`, and `semver`.
- PF-E00-T02: a reply to a contact email goes to the visitor, and server field errors show on their fields in the active language.
- PF-E00-T02: the stars keep their positions when a mobile address bar changes the viewport height.

### Removed

- PF-E00-T01: `react-icons`, `lucide-react`, `@radix-ui/react-tooltip`, `sonner`, and the local textarea, tooltip, and toast components.
- PF-E00-T01: the GitHub Packages scope in `.npmrc` and the registry token in the workflows.
- PF-E00-T02: the skill badge tooltip, the unused duration helpers and fade hook, and the page `revalidate`, which had no effect.
- PF-E02-T01: three unused profile images and the Server Action that saved the language.
