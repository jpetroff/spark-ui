# Themes

A theme is a folder of CSS in your project. It holds every visual decision, and components work the same with any theme.

## Included themes

| Theme     | Character                     | Row height at `sm`, `default`, `lg` |
| --------- | ----------------------------- | ----------------------------------- |
| `default` | Compact, with square controls | 26, 32, 40 px                       |
| `modern`  | Rounded, with neutral accents | 28, 36, 42 px                       |

Both are dark. This site uses `modern`. Import one theme, once, in your global stylesheet.

## What’s in a theme

<files>

- modern
  - index.css
  - colors.css
  - **tokens.css**
  - base.css
  - combo.css
  - layout.css
  - patterns.css
  - components
    - button.css
  - tailwind.css

</files>

| To change                            | Edit                    |
| ------------------------------------ | ----------------------- |
| A hue everywhere                     | `colors.css`            |
| A role, density or layer             | `tokens.css`            |
| A look that several components share | `patterns.css`          |
| One component                        | `components/<name>.css` |

Start in `tokens.css`. The further down this list you go, the fewer components your change reaches.

## Override a few tokens

For small changes, leave the theme alone and set tokens in your own CSS after the import.

```css title="app.css"
@import './components/css/modern/index.css';

:root {
  --color-background-action: var(--brand);
  --color-text-on-strong: var(--on-brand);
  --radius-control: 0.5rem;
}
```

> [!WARNING] Change pairs together
> A fill and the text on it are two tokens. Check their contrast after changing either one.

## Make your own theme

<steps>

1. **Copy a theme folder** and give it your project’s name, so that reinstalling the original doesn’t touch it.
2. **Point the import** at the copy’s `index.css`.
3. **Edit values, keep names.** Components and other themes rely on the same roles.
4. **Check the result** at each [density](/docs/foundation/semantic-space#density), on each [layer](/docs/foundation/layers) and in every state.

</steps>

## Shape and type

Some values follow others. In `modern`, the overlay radius is the control radius plus the list inset, so the corners of a menu and its rows stay parallel.

<tokens match="radius-* font-family-* font-weight-*" />

## Motion

Things arrive gently and leave faster, so dismissing never feels like waiting.

<tokens match="duration-* ease-*" />

## Cascade

Spark’s styles live in CSS layers and use low specificity. Your unlayered CSS always wins, without `!important`.

```css
@layer spark.tokens, spark.base, spark.components;
```

The exception is deliberate: rules that keep closed popups hidden can’t be overridden by accident.
