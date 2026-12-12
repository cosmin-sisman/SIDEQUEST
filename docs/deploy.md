# The public server

One address for everything: the API, the web app in http mode, and a Postgres event log. Every phone that opens it shares the same festival, so a scan on one phone shows on the console, the station tablet and the brand panel. The AI functions call a model once a provider key is set.

The Vercel link stays as it is: mock mode, each browser on its own.

A phone stays the same fan in every tab, because its camera opens a station's QR in a new one. To play several fans on one laptop, use private windows.

```mermaid
flowchart LR
  phones["Phones, console, tablet, screen"] -->|pages and /api| server["Render web service: apps/api serving apps/web/dist"]
  server --> db["Render Postgres: event log"]
  server -.->|only with a key set| models["Model providers"]
```

## Set it up once (owner)

`render.yaml` in the repository root describes the server and the database. Render reads it from `main`, so merge first.

1. On [render.com](https://render.com), sign in with the GitHub account that owns the repository.
2. **New → Blueprint**, pick this repository, and confirm the `sidequest` service and the `sidequest-db` database.
3. Type the values it asks for:
   - `ACCESS_KEYS`: one comma-separated line, for example `organizer=<key>,staff:st-pulse=<key>,brand:pulse=<key>,artist:ostra=<key>`. Invent new keys of 8 or more characters: this server is public.
   - One model key is enough (`GOOGLE_GENERATIVE_AI_API_KEY`, `OPENAI_API_KEY` or `ANTHROPIC_API_KEY`). Leave the others empty.
4. When the deploy is live, open `<address>/api/health`. It answers `{"ok":true}`.
5. Open `<address>/join` on two phones, `<address>/console` on a laptop and `<address>/station/st-pulse` on the tablet. Each staff screen asks for its own key once per tab.

`APP_SECRET` and `DATABASE_URL` fill themselves in.

## Limits of the free plan

- **It sleeps after 15 minutes without visits,** and waking up takes about a minute. Open the address a few minutes before a demo, or move the service to a paid plan for the day.
- **Fans' photos and clips live on the server's disk,** which is wiped at every restart, deploy or sleep. Points, check-ins and codes are in Postgres and stay.
- **The free database expires 30 days after it is created.**

## Start again from an empty festival

Run `truncate table events restart identity;` on `sidequest-db`, then restart the service. This deletes every fan, point and check-in. Phones that had joined are sent back to the join screen.

## Try it on a laptop

```
VITE_API_MODE=http pnpm build
WEB_DIR=../web/dist pnpm --filter @sidequest/api start
```

It needs `apps/api/.env` (see `.env.example`) and serves everything on that file's `PORT`.
