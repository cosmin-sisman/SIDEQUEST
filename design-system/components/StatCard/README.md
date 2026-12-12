# StatCard

One number on a dashboard, with its label and how it changed.

- **Paper only:** it lives on the brand, festival and artist dashboards.
- **You provide** the label, the value already formatted, and optionally the change with its sign and what it compares to: "+38% vs yesterday".
- **A number comes only from recorded events.** A number from the simulator carries the word SIMULATION in its label.
- **Don't show a segment with fewer than 10 people.**
- **The delta** is `color-status-free`, which reaches only 1.8:1 on white: kept as designed, so always write the sign.

| Prop | Values | Default |
|---|---|---|
| `label` | text | required |
| `value` | text | required |
| `delta` | text | none |

The card fills the width of its container: 220px in the design file.
