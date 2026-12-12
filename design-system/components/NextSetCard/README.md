# NextSetCard

The fan's next concert, the anchor of the Now screen: every recommendation is planned around it.

- **One per screen,** at the top.
- **You provide** the artist, the stage, the start time and the ETA line: "in 40 min · 6 min walk".
- **The violet to coral gradient belongs to this card alone.** Don't reuse it elsewhere.
- **Text on it** is `color-on-accent`. The small label is drawn at 70% opacity and reaches about 3.4:1 on the violet end: kept as designed.

| Prop | Values | Default |
|---|---|---|
| `artist` | text | required |
| `stage` | text | required |
| `time` | text, as "22:00" | required |
| `eta` | the text of the ETA pill | none |
| `label` | the eyebrow | `Your next set` |
