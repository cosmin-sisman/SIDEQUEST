SIDEQUEST is a festival app: between two concerts it sends you on short quests at brand stations, planned around your next set. This is how it looks and speaks.

## Two surfaces

Every screen sits on one of two grounds. Pick the ground first; the rest follows.

| Surface | For | Ground | Text | Class |
|---|---|---|---|---|
| **Night** | the fan app, on a phone, in the dark | `color-night-bg` | `color-night-text`, `color-night-muted` | `sq-night` |
| **Paper** | the dashboards: station, brand, festival, artist | `color-paper-bg` | `color-paper-ink`, `color-paper-muted` | `sq-paper` |

- **Night stacks three levels:** `color-night-bg` for the page, `color-night-surface` for cards and the tab bar, `color-night-raised` for fills inside a card. Borders are `color-night-line`, 1px.
- **Paper stacks two:** `color-paper-bg` for the page and `color-paper-surface` for cards, with `color-paper-line` borders.
- **Depth comes from these fills and 1px lines.** There are no shadows.

## Colour

- **Lime is the action and the reward.** `color-accent-lime` marks the one thing to tap (the Primary button), what you earned (points, done chain segments) and where you are (the active tab). Use it on night only: as text on paper it reaches 1.2:1.
- **Violet, coral and sky tell quests apart.** They fill quest tiles and avatars. They never carry a meaning of their own.
- **Sun is the prize:** `color-accent-sun` colours the gift icon of a reward.
- **Text on any accent is `color-on-accent`.**
- **Green, amber and red mean zone density, nothing else:** `color-status-free` under 40% full, `color-status-busy` from 40 to 85%, `color-status-full` over 85%. Always show the word with the colour.
- **On paper the action is ink:** the Ink button, `color-paper-ink`. Violet is the accent of the logo there.
- **The violet to coral gradient belongs to NextSetCard alone.**

## Type

Three families, each with one job.

| Family | Variable | Job |
|---|---|---|
| Bricolage Grotesque, 700 and 800 | `--font-display` | Names and numbers that headline: artists, quest titles, card titles, dashboard values |
| DM Sans, 400 to 700 | `--font-sans` | Everything you read or tap: body, buttons, chips, labels |
| JetBrains Mono, 700 | `--font-mono` | Numbers that count: points, codes, timers |

- **Each style is a class** named as in the tokens: `Display-XL`, `Display-L`, `Title-M`, `Title-S`, `Body-M`, `Body-Strong`, `Body-S`, `Caption`, `Label`, `Mono-XL`, `Mono-M`.
- **One Display per screen.**
- **Label is uppercase** with 1.2px tracking: add `text-transform: uppercase`, the style does not carry it.
- **Display and Title tighten** (from -0.2px to -1.5px). Body text keeps normal tracking.
- **The three faces are hosted by Google Fonts.** Load Bricolage Grotesque 700 to 800, DM Sans 400 to 700 and JetBrains Mono 700.

## Shape and space

- **Spacing is a 4px scale:** `space-4`, `space-8`, `space-12`, `space-16`, `space-20`, `space-24`, `space-32`, `space-48`. A phone screen has a `space-24` side margin; cards stack with a `space-16` gap.
- **Anything you tap or read as a tag is a pill** (`radius-pill`): buttons, chips, Density pills, avatars.
- **Cards are soft rectangles:** `radius-lg` (22px) for a quest card, `radius-md` (14px) for the tile inside it, `radius-sm` (8px) for small things inside a card. NextSetCard and ChainProgress use 24px and StatCard 16px, as drawn.

## Icons

- **One set of 44 line icons:** a 24px grid, a 2px stroke, round caps and joins, no fills.
- **The stroke stays 2px at every size:** 13px in chips, 16px in a reward row, 18px in buttons, 22px in tabs and quest tiles.
- **An icon takes the colour of its text.** In an interface use the Icon component; the files in `assets/Icons` are drawn in `color-night-text` for night surfaces.
- **The mark** is a lime tile with a four-point spark, in `assets/Logos`. Don't recolour it.

## Voice

- **The interface is in English.**
- **A quest title is an action in plain words:** "Grab a smoothie at Pulse", not "Pulse Smoothie Challenge".
- **A recommendation always says why, with a fact:** "3 min from Main Stage", "2× points: quiet zone", "On your way to Ostra". One fact per chip, two chips at most.
- **Buttons are a verb and its object,** in sentence case: "Check in", "Claim reward".
- **Numbers are exact and short:** "+100", "4/6", "22:00", "5 min". Times use the 24-hour clock.
- **A reward is named:** "A Northwear tee", never "a surprise".
- **No exclamation marks, no emoji.**

## Honest numbers

- **A number on a dashboard comes from recorded events:** a check-in, a scan, a redeemed code.
- **Anything from the simulator carries the word SIMULATION** next to it.
- **A segment with fewer than 10 people is not shown.**

## Contrast

Text reaches 4.5:1 on its ground, with two pairs kept as designed:

- **The delta on StatCard:** `color-status-free` on `color-paper-surface` reaches 1.8:1. Always write the sign.
- **The eyebrow on NextSetCard:** `color-on-accent` at 70% opacity reaches about 3.4:1 on the violet end of the gradient.

## In code

- **Styles:** load `tokens.css`, then `components/bundle.css`. Every token is a variable: `var(--color-accent-lime)`, `var(--space-16)`, `var(--radius-pill)`.
- **Components:** `components/bundle.js` puts them on `window.Sidequest` (React 18). They only set the `sq-` classes of `bundle.css`, so the same markup works without React.
- **Surface:** put `sq-night` or `sq-paper` on the page or on a section. It sets the ground, the text colour and the focus ring.
- **Types:** `components/index.d.ts` documents every prop.
