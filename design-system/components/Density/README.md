# Density

How full a zone is, as a word, a percentage and a colour.

- **Free:** under 40% full. Quests in the zone pay 2× points.
- **Busy:** 40 to 85% full.
- **Full:** over 85% full. Quests in the zone are paused.
- **The word always comes with the colour,** so the state reads without it.
- **Use it only for zone density.** These three colours mean nothing else in the app.
- **A simulated number is labelled as simulated** next to the pill.

| Prop | Values | Default |
|---|---|---|
| `state` | `free`, `busy`, `full` | `free` |
| `percent` | a number, shown as "Free · 32%" | none |
| `children` | replaces the text, such as "Full now · back at 22:30" | none |
