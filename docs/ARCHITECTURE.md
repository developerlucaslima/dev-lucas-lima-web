# Architecture

How the portfolio is organized today. Read it before changing folders, imports, or the page structure. The decisions that led here are in the [historical plan](PLANO-ARQUITETURA-E-QUALIDADE.md), in Portuguese.

## Folders

| Folder | Holds |
| --- | --- |
| `src/app/` | Route, layout, fonts, and global CSS. It composes features and holds no logic. |
| `src/features/portfolio/content/` | Professional data (`*.data.ts`), its types, and `getPortfolioContent`, which joins the data with the messages of the active language |
| `src/features/portfolio/ui/` | Portfolio sections and the space background |
| `src/features/contact/contracts/` | Message schema and the result that the server returns |
| `src/features/contact/application/` | Sending rule and the port that a sender implements |
| `src/features/contact/data/` | Resend sender, the only code that knows the email service |
| `src/features/contact/actions/` | Server Action and the function that connects it to the sender |
| `src/features/contact/ui/` | Contact form and the moon and rocket scene |
| `src/i18n/` | Languages, messages, language selector, and the action that saves the choice |
| `src/components/shared/` | Components that more than one feature uses |
| `src/hooks/`, `src/lib/` | Browser hooks and technical modules without feature knowledge |

## Import rules

`npm run structure:check` fails when one of these is broken:

- Nothing outside `src/app/` imports from `src/app/`.
- `src/lib/` does not import features.
- UI does not import a feature's `data/` folder.
- Each component lives in a folder with its own name.

Import GSAP from `src/lib/animation/gsap-client.ts`, which registers the plugins.

## Components

A component folder has `<name>.tsx`, and the files it needs among `<name>.styles.ts`, `<name>.types.ts`, `<name>.constants.ts`, `<name>.utils.ts`, and `hooks/`. Calculations go in `utils` without DOM access, so that `scripts/*.test.mjs` can test them. Sections stay Server Components; only animated or interactive parts use `'use client'`.

## Page structure

- `header` holds the language selector, the hero, and the section navigation. `main` holds the sections. `footer` closes the page. The first link skips to `main`.
- Every section uses `SectionHeader` and points to its title with `aria-labelledby`. The hero points to the `h1`.
- One button changes the skills layout. A click on a badge is a mouse shortcut for the same action.

## Contact

1. The form validates with `createContactMessageSchema` and the messages of the active language.
2. `submitContactMessage` validates again on the server and returns codes, never text. The form translates each code and shows it on its field.
3. The email goes to the owner, with the visitor's address as reply-to.

The code does not limit the number of requests. That needs shared storage or a Vercel firewall rule, which is not confirmed.

## Changing content

Edit the facts in `src/features/portfolio/content/*.data.ts` and the texts in `src/i18n/messages/`. TypeScript rejects a Portuguese file that lacks an English message, and `scripts/professional-content.test.mjs` checks the data.
