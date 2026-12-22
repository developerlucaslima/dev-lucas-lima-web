# Changelog

Notable changes to the portfolio, newest first. Each release lists `Added`, `Changed`, `Fixed`, and `Removed`.

## [Unreleased]

### Added

- PF-E00-T01: `CLAUDE.md`, the native Fradelli agents, and `docs/agents/repository-map.json`, which connect the repository to the Fradelli playbook.
- PF-E00-T01: local brand logos in `src/components/shared/brand-icon/`, with their licenses in `docs/DESIGN-SYSTEM-PORTFOLIO.md`.

### Changed

- PF-E00-T01: `@fradelli/ui` goes from `0.5.0` on GitHub Packages to `0.9.0` on public npm; CI installs it without a token.
- PF-E00-T01: text uses IBM Plex Sans and headings use Figtree, following the Kaizen style guide.
- PF-E00-T01: icons, Textarea, Tooltip, and Toast come from `@fradelli/ui`; surfaces use package tokens instead of glass.
- PF-E00-T01: the toast shows at the bottom right, where the package places it.
- PF-E00-T01: `AGENTS.md`, the pull request template, and the design system document are in English.
- PF-E00-T01: cards use the solid surface and `CardTitle`, links use the package `Button`, the experience details use `Collapsible`, and controls keep the arrow cursor.
- PF-E00-T01: `zod` goes to 4 and `@hookform/resolvers` to 5.

### Fixed

- PF-E00-T01: security advisories in `next`, `zod`, and `semver`.

### Removed

- PF-E00-T01: `react-icons`, `lucide-react`, `@radix-ui/react-tooltip`, `sonner`, and the local textarea, tooltip, and toast components.
- PF-E00-T01: the GitHub Packages scope in `.npmrc` and the registry token in the workflows.
