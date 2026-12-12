# Button

The pill button: one clear action, with an arrow that says it moves the fan forward.

- **Primary** (lime) is the main action of a screen. Use one per screen.
- **Secondary** (`color-night-raised`) is the quieter action beside it, on night.
- **Ink** (`color-paper-ink`) is the button of the dashboards, on paper. Lime is never a button on paper.
- **The label** is a verb and what it acts on, in sentence case: "Check in", "See the map", "Claim reward".
- **The arrow** is on by default. Pass `icon={false}` to drop it, or an icon name to change it.
- **`block`** stretches the button to the width of its container, for the bottom of a phone screen.

| Prop | Values | Default |
|---|---|---|
| `kind` | `primary`, `secondary`, `ink` | `primary` |
| `icon` | an icon name, or `false` | `arrow` |
| `block` | boolean | `false` |
| `href` | renders a link instead of a button | none |
| `disabled`, `type`, `onClick` | as on a button | |

Not in the design file, added here: the disabled state (45% opacity) and the focus ring (2px, lime on night, ink on paper).
