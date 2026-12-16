# Portfolio rules

Rules for working in `developerlucaslima/dev-lucas-lima-web`, the public personal site. It is a Next.js front end with a contact form, and it consumes `@fradelli/ui`. Shared rules live in the playbook; this file holds what is specific to the portfolio.

## Playbook

The roadmap and the shared standards live in [`fradelli/playbook`](https://github.com/fradelli/playbook), cloned locally at `../../fradelli/pb/playbook`. Tasks of this repository use the `PF-` prefix.

- Before implementing, read the playbook [`CLAUDE.md`](https://github.com/fradelli/playbook/blob/main/CLAUDE.md), then [`projects/portfolio/ACTIVE.md`](https://github.com/fradelli/playbook/blob/main/projects/portfolio/ACTIVE.md), then only the selected task and its Inputs.
- Follow the standards the task cites, and always the [writing](https://github.com/fradelli/playbook/blob/main/standards/general/writing.md) and [pull request](https://github.com/fradelli/playbook/blob/main/standards/general/pull-requests.md) standards.
- Change roadmap tasks, status, and `ACTIVE.md` only in the playbook, following its [integration standard](https://github.com/fradelli/playbook/blob/main/standards/general/playbook-integration.md).
- Put a new rule where the integration standard's placement table says.

## General rules

- Write in English, following the playbook [Language](https://github.com/fradelli/playbook/blob/main/CLAUDE.md#language) section. Site copy in `src/i18n/messages/` and `src/features/*/content/` keeps its localization.
- Treat the repository as public: never commit credentials, unnecessary personal data, or personal comments.
- Preserve approved content and public behavior. Do not implement future work only because a plan describes it.
- Do not add a database, authentication, service, or dependency without a consumer in the current task.
- Keep the operational diary in `docs/worklog/`; Git ignores it.

## Visual contract

- Follow the Kaizen visual contract in [`fradelli/nextjs-kaizen-app: docs/product/telas/guia-de-estilo.md`](https://github.com/fradelli/nextjs-kaizen-app/blob/developer/docs/product/telas/guia-de-estilo.md): IBM Plex Sans for text, Figtree for headings, Lucide icons, and components from `@fradelli/ui`.
- Keep the portfolio's own motion: the starry background, the moon and rocket scene, and the content animations. Every animation stops under `prefers-reduced-motion: reduce`.
- Import generic components, icons, and tokens only from the public `@fradelli/ui` subpaths. The local exceptions are listed in [the design system integration](docs/DESIGN-SYSTEM-PORTFOLIO.md).

## Code organization

- Read [the architecture plan](docs/PLANO-ARQUITETURA-E-QUALIDADE.md) before changing organization or architecture, and only the sections the task needs.
- Give each component its own folder with `<name>.tsx`, `<name>.styles.ts`, and `<name>.types.ts`. `npm run structure:check` enforces the import boundaries.

## Git and validation

- Start task work from `developer`. Claude Code uses `claude/PF-<ID>-short-description` and Codex uses `codex/PF-<ID>-short-description`.
- Open the task pull request to `developer`, following the playbook [pull request standard](https://github.com/fradelli/playbook/blob/main/standards/general/pull-requests.md) and `.github/pull_request_template.md`.
- Promote `developer` to `main` only in a separate pull request, when the owner asks for it. `main` deploys production.
- Never merge, force push, publish, or deploy without the owner's explicit authorization.
- Do not treat the legacy remote branch `dev` as `developer`. Ask the owner before redirecting, renaming, or deleting it.
- `npm run ci` runs format, lint, types, structure, tests, and build. Always run `git diff --check` and check the changed files for secrets.
- When a task finishes, record it in `CHANGELOG.md`.

## Agent

- Develop with Claude Code or Codex. In Claude Code, invoke the native `fradelli` agent in `.claude/agents/fradelli.md`. In Codex, delegate as described in [AGENTS.md](AGENTS.md).
- `.claude/settings.local.json` is personal and not versioned. Add the playbook clone there as the integration standard describes.
