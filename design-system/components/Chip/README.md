# Chip

A small pill that labels or filters: a genre to pick, the reason behind a recommendation, a points boost.

- **Default and Selected** are one choice the fan toggles, such as a genre at onboarding. Pass `onClick` and the chip becomes a button that reports `aria-pressed`.
- **Reason** says why the planner recommends a quest: "3 min from Main Stage". One fact per chip, at most two chips per quest. The text comes from the planner's templates, never from free text.
- **Boost** shows a points multiplier: "2× points".
- **Paper** is the same chip on a dashboard.
- **Keep the text to a few words.** Genres are lowercase.

| Prop | Values | Default |
|---|---|---|
| `kind` | `default`, `selected`, `reason`, `boost`, `paper` | `default` |
| `icon` | an icon name, or `false` | `check` on selected, `sparkle` on reason, `zap` on boost |
| `onClick` | makes the chip a button | none |
