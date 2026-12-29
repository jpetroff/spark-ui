# Colors

Components ask for a role, such as secondary text or a danger border. The theme decides which color fills it.

## From palette to component

1. **Palette.** Raw ramps such as `--color-stone-neutral-825`. They carry no meaning.
2. **Tokens.** Roles such as <token name="color-text-secondary" />. Each one points to a palette step.
3. **Components.** They read tokens and never the palette, so one edit to a token reaches every component that uses the role.

Follow the same rule in your app: if no token fits, add a role instead of using a palette step.

## Reading a token name

A name says what is painted, then the role, then the state: `--color-background-action-hover`.

| Part    | Values                                                      |
| ------- | ----------------------------------------------------------- |
| Painted | `text`, `icon`, `background`, `border`, `outline`           |
| Role    | `primary`, `neutral`, `field`, `action`, `selected`, `info` |
| State   | None at rest, then `hover` and `pressed`                    |

## Text and icons

Two levels of text cover most screens. Use primary for content and secondary for what supports it.

<tokens match="color-text-primary color-text-secondary color-text-link color-text-disabled color-icon-default color-icon-muted" />

## Actions and controls

- **Action** is the strongest fill in the theme. Keep it for the main action.
- **Neutral** fills are translucent, so one value works on every [layer](/docs/foundation/layers).
- **Selected** marks what is checked, on or current. Its fill and border change together.

<tokens match="color-background-action color-text-on-strong color-background-neutral color-background-selected color-border-selected color-border-control color-border-divider" />

## Feedback

Info, success, warning and danger each have a text, icon, border and background token. Use them as a set, and always add a label or an icon: color alone doesn’t tell everyone the status.

<palette names="info success warning danger" steps="175 275 750" layout="grid" />

## Contrast

Check text against the lightest surface it can appear on. For most text that is layer 3, where overlays sit.

<contrast text="color-text-primary" surface="color-background-layer-3" />

<contrast text="color-text-secondary" surface="color-background-layer-3" />

## Dark by default

Both themes are dark. A light theme needs new token values and `color-scheme: light`, which also switches native scrollbars and form controls. See [Themes](/docs/guides/themes).

## Palette

<palette names="stone-neutral primary secondary info success warning danger teal peach" data-layout="bleed" />

Use the palette to build or adjust a theme. In an app, use the tokens above.
