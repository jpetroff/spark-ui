# Layers

A layer says how far a surface is from the page. Raised surfaces are lighter, and their content adapts to them.

## Four surfaces

| Layer | Use                                    |
| ----- | -------------------------------------- |
| 0     | The page                               |
| 1     | A panel on the page, such as a sidebar |
| 2     | A panel inside a panel                 |
| 3     | Overlays: menus, dialogs and toasts    |

<tokens match="color-background-layer-* color-background-surface" />

## Set a layer

Mark the element, and it paints its own background. Overlays set layer 3 themselves.

```html
<main data-spark-layer="0">
  <aside data-spark-layer="1">
    <section data-spark-layer="2">…</section>
  </aside>
</main>
```

- Go up one layer when a surface sits on another. Don’t skip layers for emphasis.
- If you need more than three layers in a page, flatten the structure or use a divider.
- For a custom part that should match its container, read <token name="color-background-surface" /> instead of a numbered layer.

## Content adapts

Neutral fills are translucent, so the same button works on every layer. In the modern theme, field fills also change with the nearest layer to stay visible.

<columns>
<column>

<preview component="button" variant="secondary" layer="0" align="center">
Layer 0
</preview>

</column>
<column>

<preview component="button" variant="secondary" layer="1" align="center">
Layer 1
</preview>

</column>
<column>

<preview component="button" variant="secondary" layer="2" align="center">
Layer 2
</preview>

</column>
<column>

<preview component="button" variant="secondary" layer="3" align="center">
Layer 3
</preview>

</column>
</columns>

## Edges, shadows and scrim

- **Color** separates surfaces on the page.
- **A divider and a shadow** separate an overlay from whatever is under it.
- **A scrim** dims the page only when a modal dialog blocks it.

<tokens match="shadow-overlay color-background-scrim color-border-divider radius-overlay" />

## Stacking order

A layer sets color, not `z-index`. Overlays handle their own stacking: they start at `--s-overlay--base`, which is 1000, and a nested overlay goes above its parent.

- Keep your app’s own `z-index` values below the base.
- Change the base, not individual components, if your app has to go higher.
