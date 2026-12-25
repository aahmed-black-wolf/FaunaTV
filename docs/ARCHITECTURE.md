# Architecture

## Folders

```
src/
  app/
    [locale]/       public pages
    studio/         admin pages, always /studio/<feature>
    api/            route handlers
  components/
    ui/             buttons, inputs, icons; knows nothing about features
    common/         shared pieces that do know our content (cards, headings)
    layout/         header, footer, page shell
    <feature>/      everything one feature or page renders
    studio/<feature>/
  hooks/<feature>/  use-*.ts, React Query and browser state
  state/<feature>/  Zustand stores (*-state.ts)
  lib/
    db/             every database query
    schemas/        zod schemas for forms and API bodies
    <feature>/      plain logic, no React
  i18n/             locale routing and helpers
  types/
messages/           ar.json, en.json
tests/              mirrors src
```

File names are kebab-case and exports are named. A component goes in the folder of the feature that uses it; it moves to `common` when a second feature needs it.

## Layers

`app → components → hooks → lib`. Imports go only in that direction, and ESLint fails the build of anything else:

- `lib` never imports components, hooks or stores.
- `components/ui` never imports a feature.
- Components and hooks never import a Supabase client. They call `src/lib/db`.

Exceptions that hold a client on purpose: `lib/auth` (sign-in and the admin check), `lib/premium` (paused until subscriptions return), `lib/catalog/catalog-queries.ts` and `lib/studio/media.ts` (they choose which client a query runs with), `state/auth`, `src/proxy.ts`.

To move the data to another server, change `lib/supabase`, `lib/db` and those exceptions.

## Which tool for what

| Need | Use |
|---|---|
| Data on a public page | Server component → cached reader in `lib/catalog` or `lib/db` |
| Data in the studio or after a click | React Query hook in `hooks/<feature>` |
| State shared by distant components | Zustand store in `state` |
| Form | React Hook Form with a schema from `lib/schemas` |

## Languages

- `resolveLocale(params.locale)` comes first in every page, layout and `generateMetadata`. Without it the page stops being static.
- Arabic is the source: the type check fails when `en.json` misses a key.
- `next.config.ts` maps unprefixed addresses to `/ar`. Those rewrites run in `afterFiles`, so real files and routes win.
- The browser gets only the namespaces that client components read. When a client component starts reading a server-only one, `tests/i18n/messages.test.ts` fails; remove it from `src/i18n/client-messages.ts`.

## Cache

- Public reads are cached with `unstable_cache` under the tags in `lib/cache/cache-tags.ts`. A studio save clears the catalog tag.
- Readers throw on failure. `safe()` catches at the page, so an outage is never stored as "no content", and `holdBriefly()` makes a degraded page retry after a minute.
- Segment config (`revalidate`, `dynamic`) must be a literal; Next.js does not read imported constants.
- `generateStaticParams` returns `[]` on large sections: pages are built on their first visit, then cached.

## Studio access

A section is declared once in `lib/studio/sections.ts` with the permissions that open it. The menu, the page guard (`requireStudioSection`) and the tests read that list. `src/proxy.ts` is only the first gate: pages and API routes check again, and row level security in the database is the final one.

To add a section: add it to `sections.ts`, add `app/studio/(dashboard)/<feature>/page.tsx` that calls the guard, and put the screen in `components/studio/<feature>`.

## Security rules

- The service client bypasses row level security. Server only, after checking who is asking, and never with a user id taken from the request.
- A URL typed by a person is fetched with `safeFetch`, which checks every redirect. The name is resolved again by `fetch`, so a DNS record that changes in between can still pass: keep callers behind an admin check.
- API bodies go through a schema with `readJson`.
- `hitRateLimit` counts per process. With several instances each has its own counter.

## Do not change without reading this

- The consent script in `[locale]/layout.tsx` must stay before any Google tag.
- The bucket name `wild-legends-media` is inside stored image URLs.
- `/world/<id>` accepts a uuid or the text address that older links use.
- `tooling/next-flight-escape.mjs` patches Next.js after install: without it, Google's AdSense preview breaks on pages that contain emoji. Check it after every Next.js upgrade.
