# Meet Aghera — Personal Site (Next.js)

Static site generated from the provided cursor payload: hero, projects, resume, chat UI shell, and contact. Tailwind + App Router with content centralized in `src/data/site.ts`.

## Run locally

```bash
npm install
npm run dev
# open http://localhost:3000
```

## Content & structure

- `src/data/site.ts`: single source for site copy, links, skills, projects, chatbot config.
- Pages: `src/app/page.tsx`, `/about`, `/projects`, `/resume`, `/chat`, `/contact`.
- Components live under `src/components/*`.
- Assets: `public/assets` (logo, portrait, project placeholders, resume pdf placeholder).

## Chatbot UI wiring

The chat page renders a UI shell that expects `POST /api/chat` with `{ sessionId, message, mode? }`. Implement the backend (NestJS or Next API route) and connect streaming + citations. Ingestion paths for RAG are listed under `cursorPayload.chatbot.ingestion`.

## Deploy

- Vercel: zero-config for the frontend. Set `NEXT_PUBLIC_*` keys if you add API hosts.
- Static export: `next build && next export` works because the current site is static; add rewrites if you later proxy `/api` to a backend.

## Next steps (backend)

- Implement `/api/chat` orchestrator and `/api/ingest` per `developer_notes` in `src/data/site.ts`.
- Replace placeholder images/PDF with real assets and demos/repos where available.
