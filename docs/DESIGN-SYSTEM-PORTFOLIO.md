# Design system in the portfolio

How the portfolio consumes `@fradelli/ui`, and what it keeps locally. Read it before changing styles, icons, or the package version.

## Current integration

- `package.json` pins `@fradelli/ui` to `0.9.0`, installed from public npm without a token. `package-lock.json` resolves it from `registry.npmjs.org`.
- `src/app/globals.css` imports `@fradelli/ui/styles.css` once and registers its `dist` folder with `@source`.
- `src/app/fonts.ts` loads IBM Plex Sans (`--font-ibm-plex-sans`) and Figtree (`--font-figtree`). The package reads both: text uses IBM Plex Sans, and `src/app/portfolio-theme.css` gives `h1` to `h3` the package heading font.
- The theme is dark and explicit on `<html>`.
- The visual reference is the Kaizen style guide, `fradelli/nextjs-kaizen-app: docs/product/telas/guia-de-estilo.md`.

| Need | Source |
| --- | --- |
| Buttons, navigation, pending submit | `@fradelli/ui/button`, `@fradelli/ui/navigation-item`, `@fradelli/ui/pending-button` |
| Card titles | `CardTitle asChild` over the heading, with `text-base` |
| Links shown as actions | `Button asChild` with the `link`, `outline`, or `ghost` variant |
| Expandable details | `@fradelli/ui/collapsible` |
| Cards, badges, fields | `@fradelli/ui/card`, `@fradelli/ui/badge`, `@fradelli/ui/field`, `@fradelli/ui/input`, `@fradelli/ui/textarea` |
| Tooltip | `@fradelli/ui/tooltip` |
| Toast | `@fradelli/ui/toast`: `Toaster` in `src/app/page.tsx`, `toast.add()` in the hooks |
| Icons | `@fradelli/ui/lucide-icons`, imported by name |
| Brand logos | `src/components/shared/brand-icon/`, see [Brand logos](#brand-logos) |

- Pass every close label from the messages. The toast close label is `Contact.submitToastMessages.closeLabel`.
- Surfaces use the package tokens (`bg-surface`, `bg-surface-elevated`, `border`). Pass `surface="solid"` to every `Card`, because the package default is glass. Do not use the glass classes.
- Links and buttons keep the arrow cursor, as in Kaizen.

## Local exceptions

| Exception | Where | Why |
| --- | --- | --- |
| Starry background and shooting stars | `src/features/portfolio/ui/components/space-background/` | The portfolio's own visual identity, kept by owner decision on 2026-12-15 |
| Moon and rocket scene | `src/features/contact/ui/components/moon-and-rocket/` | Kept by owner decision on 2026-12-15 |
| Content animations: typewriter, fades, scroll reveal, card hover, skills gravity | `src/components/shared/`, `src/features/portfolio/ui/` | Kept by owner decision on 2026-12-15 |
| Hero title scale | `src/app/portfolio-theme.css` | A display title has no token in the package |
| Card text at the 16/24 reading size, with 16 px titles | Section styles | The package card text is 12 px, and the portfolio is read as prose |
| Brand logos | `src/components/shared/brand-icon/` | Lucide 1.x has no brand logos |

Every animation stops under `prefers-reduced-motion: reduce`, through the rule in `src/app/globals.css` and the motion hooks.

## Brand logos

`BrandIcon` draws each logo from path data in `brand-icon.constants.ts`. The data was copied from the icon sets bundled in `react-icons` 5.5.0 and `lucide-react` 0.483.0, which the portfolio no longer installs.

| Logos | Source | License |
| --- | --- | --- |
| CSS, GitHub mark, Java, Node.js, React | [Font Awesome Free](https://fontawesome.com/) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); this table is the attribution |
| Next.js, Tailwind CSS | [Remix Icon](https://github.com/Remix-Design/RemixIcon) | [Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0) |
| GraphQL, JavaScript, NestJS, PostgreSQL, Spring Boot, TypeScript | [Simple Icons](https://simpleicons.org/) | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| GitHub and LinkedIn outlines | [Lucide](https://lucide.dev/) | [ISC](https://github.com/lucide-icons/lucide/blob/main/LICENSE) |

The logos are trademarks of their owners and appear only to name the technologies and profiles.

## Updating the package

1. Read the package `CHANGELOG.md` between the current and the new version.
2. Run `npm install --save-exact @fradelli/ui@<version>`.
3. Run `npm run ci`, then check PT and EN at 320, 390, 768, and 1440 px.
