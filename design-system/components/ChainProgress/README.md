# ChainProgress

How far the fan is through a chain of quests, and what waits at the end.

- **You provide** the title, how many quests are done, the total and the reward.
- **One segment per quest:** lime when done, `color-night-raised` when not. It works for chains of 3 to 8 quests.
- **The count** ("4/6") is set in mono, in lime.
- **The reward line** names the prize itself, never "a surprise".

| Prop | Values | Default |
|---|---|---|
| `title` | text | required |
| `done` | a number | required |
| `total` | a number | required |
| `reward` | text | none |
