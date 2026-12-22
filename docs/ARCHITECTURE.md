# Architecture

How the portfolio is organized today. Read it before changing folders, imports, or the page structure. The decisions that led here are in the [historical plan](PLANO-ARQUITETURA-E-QUALIDADE.md), in Portuguese.

## Folders

| Folder | Holds |
| --- | --- |
| `src/app/` | Fonts, global CSS, `sitemap.ts`, `robots.ts`, and the page and layout of each language in `[locale]/`. It composes features and holds no logic. |
| `src/features/portfolio/content/` | Professional data (`*.data.ts`), its types, and `getPortfolioContent`, which joins the data with the messages of the active language |
| `src/features/portfolio/ui/` | Portfolio sections and the space background |
| `src/features/contact/contracts/` | Message schema and the result that the server returns |
| `src/features/contact/application/` | Sending rule and the port that a sender implements |
| `src/features/contact/data/` | Resend sender, the only code that knows the email service |
| `src/features/contact/actions/` | Server Action and the function that connects it to the sender |
| `src/features/contact/ui/` | Contact form and the moon and rocket scene |
| `src/i18n/` | Languages, their URLs, messages, and the language selector |
| `src/middleware.ts` | Sends `/` to the visitor's language and saves the choice in a cookie |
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

## Languages and URLs

- `/en` and `/pt` are the pages. `src/i18n/routing.ts` defines them, and both are static files refreshed once a day.
- `/` redirects to the language in the cookie, then to the browser's language, then to English.
- The language selector is a pair of links, so each language can be opened, shared, and indexed.
- Each page has a canonical URL and `hreflang` links to the other language. `/sitemap.xml` lists both. The domain is in `src/lib/site/site-url.ts`.

## Contact

1. The form validates with `createContactMessageSchema` and the messages of the active language.
2. `submitContactMessage` validates again on the server and returns codes, never text. The form translates each code and shows it on its field.
3. The email goes to the owner, with the visitor's address as reply-to.

4. A visitor can send 3 valid messages in 10 minutes. The next one is not sent, and the form asks the visitor to wait.

`createRequestLimiter` counts in memory by network address. Each server instance has its own count, and a new deploy clears it, so this stops repeated messages but not a distributed attack. A Vercel firewall rule is the way to get a shared count.

## Changing content

Edit the facts in `src/features/portfolio/content/*.data.ts` and the texts in `src/i18n/messages/`. TypeScript rejects a Portuguese file that lacks an English message, and `scripts/professional-content.test.mjs` checks the data.
