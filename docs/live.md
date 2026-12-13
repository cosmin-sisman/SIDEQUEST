# The live app

Two addresses over one server and one database. What a fan does on a phone shows on the team's screens, and the other way round.

| Address | Who | What opens |
| --- | --- | --- |
| fan | fans | register, sign in, the whole fan app |
| admin | the platform, the festival, brands, artists, stands | sign in, set up an invited account, every staff screen, the stand's QR, the big screen |
| demo (`pnpm deploy:web`) | the presenter | the demo stage; everything stays in that browser |

The fans' app is at https://sidequest-fans.vercel.app and the team's at https://sidequest-team.vercel.app (both in `apps/web/live.json`). A screen opened on the wrong address sends the person to the right one.

## Accounts

There is no email provider, so nothing is sent: an account opens with an email and a password, and the address is not confirmed. With a provider (`mail` in `createApp`) the password doors close and codes by email take over, for staff too.

- **Fans** register alone.
- **Team:** only with an invitation link, which a super admin makes in **Accounts**. The link works once. The first super admin gets theirs from `node apps/api/dist/first-admin.cjs <email> <name>`, run with the server's `DATABASE_URL` and `APP_SECRET`.
- The invented people of the demo (Irina, Ana, Bea…) are listed, but nobody can sign in as them.

## Set up once

1. Two Vercel projects, linked in `.vercel/live/fan` and `.vercel/live/admin` (`vercel link`).
2. A Postgres connected to the fan project, so `DATABASE_URL` is in its production environment.
3. `APP_SECRET` (16+ characters) in the same place. Changing `APP_SECRET` later locks every account out: addresses are recognised by a hash keyed with it.

Then `pnpm deploy:live`.

## Good to know

- The festival clock starts paused on Saturday 21:20. The organizer moves it from **Control room**.
- The festival starts empty. **Add a demo crowd** fills it with simulated fans, marked as such.
- A function does not stream: the screens ask for news every 5 seconds, and at once after their own writes. A read that is a POST must not count as a write, or the screen refreshes forever.
- A photo is made smaller before it is sent; a clip has to stay under 4 MB (the host's limit).
