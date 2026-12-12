# QuestCard

One recommended quest: what to do, where, why now and what it pays.

- **You provide** the title, the meta line (brand · zone · walking time), up to two reasons and the points.
- **Recommended:** the tile takes the quest's colour and icon, and the reasons are Reason chips. The icon is `color-night-text` on violet and `color-on-accent` on coral and sky.
- **Paused:** when the zone is over 85% full. The tile shows the pause icon, the text mutes, a Full pill says when to come back, and the Paused label replaces the points.
- **The title** is an action in plain words: "Grab a smoothie at Pulse".
- **The top three** shows at most one quest per brand.

| Prop | Values | Default |
|---|---|---|
| `state` | `recommended`, `paused` | `recommended` |
| `title` | text | required |
| `meta` | text | none |
| `icon` | an icon name | `zap` |
| `color` | `violet`, `coral`, `sky` | `violet` |
| `reasons` | up to two strings | none |
| `points`, `multiplier` | numbers, as on Points | none |
| `pausedNote` | the text of the Full pill | none |
| `pausedLabel` | the label on the right | `Paused` |

The card fills the width of its container: 342px on a 390px phone screen.
