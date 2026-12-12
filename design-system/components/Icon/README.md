# Icon

One of the 44 line icons of the system, drawn on a 24px grid with a 2px round stroke.

- **Colour** comes from the text colour around the icon (`currentColor`). Set `color` on the parent; never fill an icon.
- **Sizes in use:** 13px inside chips and the ETA pill, 16px in a reward row, 18px in buttons, 22px in tabs and quest tiles, 24px elsewhere. The stroke stays 2px at every size, as in the design file.
- **Decorative by default.** Pass `label` when the icon is the only thing that names an action.
- **Don't** mix in icons from another set. A missing icon is drawn on the same grid with the same stroke and added to `icons.json`.

| Prop | Values | Default |
|---|---|---|
| `name` | one of the 44 names below | required |
| `size` | px | `24` |
| `label` | an accessible name | none: hidden from screen readers |

Names: `zap`, `map`, `calendar`, `users`, `gift`, `clock`, `walk`, `music`, `check`, `pause`, `qr`, `bag`, `camera`, `mic`, `sparkle`, `arrow`, `trend`, `alert`, `lock`, `shuffle`, `grid`, `tent`, `plug`, `settings`, `bell`, `shield`, `search`, `mail`, `message`, `plus`, `filter`, `chevron`, `more`, `eye`, `key`, `globe`, `list`, `download`, `edit`, `user-plus`, `link`, `x`, `refresh`, `send`.
