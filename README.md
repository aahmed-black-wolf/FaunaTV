# FaunaTV

Bilingual (Arabic and English) wildlife archive: legends, documentaries, animals, comparisons and articles. Next.js App Router, TypeScript, Tailwind, Supabase.

## Run it

```bash
bun install
cp .env.example .env.local   # then fill in the values
bun run dev
```

| Command | What it does |
|---|---|
| `bun run check` | Types, lint and tests. Run it before every pull request. |
| `bun run build` | Production build |
| `bun run preview` | Cloudflare build, run locally |
| `bun run deploy` | Build and deploy to Cloudflare |

## Where things are

- Public site: `src/app/[locale]`. Arabic has no prefix, English is under `/en`.
- Admin: `/studio`, one page per feature (`/studio/legends`, `/studio/videos`, …).
- Texts: `messages/ar.json` and `messages/en.json`.
- Database migrations: `supabase` (main database) and `supabase-blog` (content database).
- `content/unpublished`: written articles and comparisons that are not on the site yet.

Read [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) before adding a feature.
