# TabBar

The bottom navigation of the fan app: Now, Map, Schedule, Crew, Rewards.

- **Fan app only.** The dashboards use a sidebar.
- **Pass `active`** with the id of the current tab: `now`, `map`, `schedule`, `crew` or `rewards`.
- **It is 84px tall:** 56px of tabs and 28px left for the home indicator of the phone. Pin it to the bottom of the screen.
- **Five tabs at most.** Pass `tabs` to change them.

| Prop | Values | Default |
|---|---|---|
| `active` | a tab id | none |
| `tabs` | a list of `{ id, label, icon, href }` | the five tabs above |
| `onSelect` | called with the tab id | none |
| `label` | the accessible name of the navigation | `Main` |
