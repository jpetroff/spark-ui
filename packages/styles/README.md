# Spark styling and editable APIs

Component installs include the CSS required for positioning, overlay stacking, scrolling, and hidden content. Each public index imports its own `styles.css`, which loads that component's functional rules and the shared `styles/index.css` foundation. React and Svelte share the same CSS.

## Install and select a theme

React and Svelte share the same themes. Each theme installs under `<components alias>/css/<name>/`, beside `ui/`. Component installs leave these folders alone.

| Theme     | Appearance                            | Minimum input and row height at sm / default / lg |
| --------- | ------------------------------------- | ------------------------------------------------- |
| `default` | Compact, square controls              | 26 / 32 / 40 px                                   |
| `modern`  | Rounded controls with neutral accents | 28 / 36 / 42 px                                   |

With the `@spark` registry configured in `components.json`, install the theme you want. For example, to use Modern, run

```sh
pnpm dlx shadcn@latest add @spark/spark-theme-modern
```

Import one theme near the top of your global stylesheet so portals inherit its tokens.

```css
@import './components/css/modern/index.css';
```

For the compact theme, use `@spark/spark-theme-default` and `./components/css/default/index.css`. The display bench uses the import in `src-display/sample-styles.css`. Storybook has its own **Theme** toolbar.

To make a project theme, copy a theme folder as a sibling and point the import at its `index.css`. Keep semantic roles in place and edit their values in `tokens.css`. Use `data-layout` for groups and `data-combo` for rows with icons, labels and actions. Modern derives layout padding from the row minimum and adds one list inset to the control radius for floating panels.

| File within the theme   | Purpose                                                    |
| ----------------------- | ---------------------------------------------------------- |
| `index.css`             | Cascade layer order and theme imports                      |
| `colors.css`            | Primitive color palette                                    |
| `tokens.css`            | Semantic colors, density, typography, and effects          |
| `base.css`              | Document typography and surfaces                           |
| `components/<name>.css` | Visual rules for each component, including Fieldset markup |
| `tailwind.css`          | Optional Tailwind v4 adapter                               |

To distribute another theme from Spark, list its CSS files in a `spark-theme-<folder>` item in `registry.json`. The registry builder creates the React and Svelte items from that list.

If your project enabled individual `recipe.css` imports, install the theme first and copy over edits from those recipes and any shared token edits. Remove the old recipe and sample imports, then add the global theme import. The Tailwind adapter has also moved into the theme folder.

## Customize the API in the index

Each visual index exports an assembled component under its actual name, with matching props such as `DatePickerProps`. Add or remove props and markup to fit your application. The TypeScript interfaces document every nested part. The same export exposes its subcomponents, such as `DatePicker.Root` and `DatePicker.Input`, for custom compositions. The native Button primitive is available as `Button.Root`, with `ButtonRootProps` for its props.

| Component    | Composition and deliberate limits                                                                                                                               |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Button`     | Native Button with `parts.button` for events, refs, disabled, variant, and size; `variant="inline"` for in-component use                                        |
| `Checkbox`   | Control, checked/mixed indicators, inline text from `children`, and native hidden input                                                                         |
| `Field`      | Wrapper for any input: label, required marker, optional `labelEnd`, hint and error; passes ids and state to its child                                           |
| `Input`      | Native input in a control box with optional icons, `endSlot` and `clearable` button; `Textarea` (plus slots on all four sides) and `NativeSelect` share the box |
| `Dialog`     | Trigger, backdrop, positioner, titled/described content, body, and close button                                                                                 |
| `Popover`    | Trigger, positioner, titled/described content, body, and close button                                                                                           |
| `DatePicker` | Single-date day calendar with navigation, weekdays, and selectable cells; use primitives for range or month/year views                                          |

### Icon slots

Button, Field, Select, Menu, Tabs, SegmentGroup and TreeView accept icons through their assembled props: `icon`/`endIcon` (Button), `startIcon`/`endIcon`/`endSlot` (Input; Textarea adds `startSlot`, `topSlot` and `bottomSlot`), `icon` plus item `icon` (Select), `triggerIcon` plus item `icon` (Menu), item `icon`/`iconOnly` (Tabs, SegmentGroup), and node `icon` or `nodeIcon` (TreeView). React takes nodes; Svelte takes snippets. Each icon is wrapped in `<span data-slot="icon" aria-hidden="true">`, which the theme sizes to `--size-icon` for SVG and icon fonts alike. In compound markup, use the same wrapper; around a `Textarea.Native`, put it in a `Textarea.Slot` with a `side`.

- **Alignment.** A leading icon starts `--space-row-inline` inside the control border. Menu and Select rows subtract their list inset, so trigger, input and dropdown-row icons share one column at every density.
- **Icon-only.** Elements with only an icon get `data-icon-only` and become squares of `--size-row-min`. Name them with `aria-label` (Button, Menu trigger). For Tabs and SegmentGroup items, `iconOnly` keeps the label as visually hidden text and as the tooltip.
- **Rows (`data-combo`).** Button, the Menu and Select triggers and the rows of Menu, Select, Combobox and Listbox share one row layout from the theme's `combo.css`: `data-combo="block"` on the row, with `leading` (checkbox mark, icon), `mid` (label, optional `multiline` description) and `trailing` (shortcut chip, end icon, indicator) children. Dropdown rows put it on the Ark item itself, so each row is one element. A block has a transparent `--size-border` edge and block padding `(--size-row-min − --line-height-control) / 2` less that edge, so a one-line row is exactly `--size-row-min` and a row with a description grows by one line with the same top and bottom margins. `block sm` / `block lg` load a density profile on the row; `block square` is an icon-only square. Tune a row with `--s-combo--gap`, `--s-combo--padding-inline` and `--s-combo--padding-block`. Items accept `description`, `endIcon` and `shortcut`; Select, Combobox and Listbox take `itemControl="checkbox"` for a leading checkbox mark, and Menu items with `checked` become checkbox items. `ListItem` renders the same markup as a display-only standalone component.
- **Tabular content (`data-tabular`).** Both themes provide `tabular.css` for header and row dividers, text alignment, heading weight and cell padding. Use `header`, `row`, `heading` and `cell` on the corresponding blocks or on `thead`, body `tr`, `th` and `td` in a table with collapsed borders. Set `--s-tabular--padding-inline` and `--s-tabular--padding-block` on the container to adjust spacing. Table keeps native column alignment inside a horizontally scrollable container. StructuredList switches to labeled fields below 40rem of container width.
- **Inline button.** `variant="inline"` is the Button for places where a row-size button does not fit: inputs (clear, show password, copy), tags, list rows with extra actions, tabs, menu rows, and running text as a pseudolink. It keeps every Button slot and prop, has no fill, padding or border, and is exactly one icon (`--size-icon`, square) or one text line tall, never narrower than it is tall, so it never changes its host's height. It ignores `size` and follows the host's density. Hover and press change only the foreground: `--color-text-link`/`-hover`/`-pressed` with a label, `--color-icon-default`/`-hover`/`-pressed` when icon-only (`data-icon-only`). `backdrop` also paints a `::before` plate on hover and press. The plate reaches `--s-button--inline-inset` (one `--space-unit` by default) past the button and is absolutely positioned, so it never moves the host's content; it also widens the hit area and frames the focus ring. Hosts with tight padding lower the inset, as TagsInput does for its delete button. Combobox, PasswordInput, TagsInput, Clipboard, FileUpload and SignaturePad render their small buttons this way (Ark part `asChild` around `Button.Root`), Input draws one with `clearable`, and Menu items take `actions`.
- **Input control.** The assembled Input, Textarea and NativeSelect wrap their native element in `Input.Control` (`.spark-input-control`). That box draws the border, invalid and disabled states, and the `:focus-within` ring, so focus looks the same when an icon or extra item such as a clear button sits beside the input. Clicking the box or an icon focuses the input. A bare `Input.Native` keeps its own input styling. Labels come from a surrounding `Field` (or `Fieldset` for groups); inputs take no `label` prop.

The additional imported samples cover:

| Component                    | Editable composition                                                                                |
| ---------------------------- | --------------------------------------------------------------------------------------------------- |
| `NumberInput`                | Input and increment/decrement controls; label from `Field`                                          |
| `Switch`                     | Track, thumb, inline text from `children`, and hidden input                                         |
| `RadioGroup`, `SegmentGroup` | Choices with native hidden inputs; group label from a `Fieldset` legend                             |
| `Select`                     | List collection, trigger, options, and hidden select; supports multiple selection and checkbox rows |
| `Menu`                       | Trigger, action items and `checked` checkbox items; use primitives for submenus and radio actions   |
| `Tabs`                       | Named tab list and matching panels from item data                                                   |
| `HoverCard`                  | Trigger and supplementary hover content                                                             |
| `FloatingPanel`              | Trigger, draggable titled header, body, close button, and resize handle                             |
| `ScrollArea`                 | Dimensioned viewport with both scrollbars; supply dimensions through part props                     |
| `TreeView`                   | Recursive `id`/`name` nodes; use primitives for custom collections and async loading                |
| `JsonTreeView`               | Accessible JSON tree with expansion and display options                                             |
| `Table`                      | Native table sections, scoped headings, optional caption and horizontal scrolling                   |
| `StructuredList`             | Labeled columns, responsive rows and composable cells with independent controls                     |
| `Tag`                        | Short label with optional trailing action, also used by TagsInput                                   |
| `ListItem`                   | Display-only `data-combo` row: icons, label, description, shortcut, checkbox mark                   |
| `Toggle`, `Swap`             | Toggle button content, or two controlled display states                                             |
| `Toast`                      | Notification region backed by a stable `createToaster()` store                                      |
| `Format`                     | Callable number formatter with attached byte, time, and relative-time formatters                    |

The visual components have Storybook stories using their public indexes. Format, Highlight, and Portal use their existing primitive presentation. Highlight and Portal indexes include usage examples without an extra assembly. Toast stores should be created once per region; React content uses nodes and Svelte content uses snippets.

Locale and Environment indexes document their provider APIs. Locale supplies language/direction, and Environment supplies the document or root node.

For example, the React Popover wrapper supports both part props and composition with your own button:

```tsx
import { Popover } from './components/ui/popover'
import { Button } from './components/ui/button'

;<Popover
  title="Notifications"
  description="You are all caught up."
  trigger={<Button.Root variant="outline">Open popover</Button.Root>}
  parts={{
    root: { defaultOpen: false, positioning: { placement: 'top' } },
    trigger: { asChild: true },
    content: { className: 'notification-panel' },
  }}
/>
```

The same parts remain available directly:

```tsx
<Popover.Root>
  <Popover.Trigger asChild>
    <Button.Root>Open popover</Button.Root>
  </Popover.Trigger>
  <Popover.Positioner>
    <Popover.Content className="notification-panel">
      <Popover.Title>Notifications</Popover.Title>
      <Popover.Description>You are all caught up.</Popover.Description>
      <Popover.CloseTrigger>Close</Popover.CloseTrigger>
    </Popover.Content>
  </Popover.Positioner>
</Popover.Root>
```

Svelte indexes contain the documented prop API and export the rendered composition from `svelte/<component>-composition.svelte`. Edit that small file for markup changes. Content uses snippets; DOM classes use `class`:

```svelte
<script lang="ts">
  import { Popover } from './components/ui/popover'
</script>

<Popover parts={{ root: { defaultOpen: false }, content: { class: 'notification-panel' } }}>
  {#snippet title()}Notifications{/snippet}
  {#snippet description()}You are all caught up.{/snippet}
</Popover>
```

The wrappers forward controlled state and callbacks through `parts.root`. React part props retain refs. When you need Svelte `bind:ref`, `bind:checked`, `bind:open`, or `bind:value`, use the compound primitives directly or add the desired binding to your wrapper. Svelte `asChild` uses a snippet receiving a prop-merging function, rather than React's boolean `asChild`. Keep that merged prop spread when replacing a DOM element. See the vendored primitive types for this checkout's exact API.

Ark's [composition guide](https://ark-ui.com/docs/guides/composition) describes the underlying compound-component pattern. Each index links to its component reference. Existing stories show raw compound composition alongside a customized wrapper story.

## Your own CSS and CSS Modules

You can style the stable `spark-<component>-<part>` classes and Ark state attributes (`data-state`, `data-invalid`, `data-disabled`) directly, or pass application-owned classes through part props. No sample tokens are required when you supply your own design values:

```css
/* Notification.module.css */
.panel {
  padding: 1rem;
  border: 1px solid var(--project-border);
  border-radius: 0.5rem;
  background: var(--project-surface);
  color: var(--project-text);
}
```

```tsx
<Popover title="Notifications" parts={{ content: { className: styles.panel } }} />
```

## Dark tokens, surfaces, and density

Override semantic variables in application-owned CSS loaded after the theme. Use `tokens.css` to find the role for each override.

```css
:root {
  --color-background-action: var(--project-primary);
  --color-text-on-strong: var(--project-on-primary);
  --radius-control: 0.5rem;
}
```

When upgrading from the legacy `theme.css`, remove its imports and any code that toggles `.dark` on the document. Rename visual overrides by role. For example, `--spark-action` becomes `--color-background-action`, `--spark-focus` becomes `--color-outline-focus`, and `--spark-control-height` becomes `--size-row-min`. Existing Tailwind utilities such as `bg-spark-action` use the new variables through the adapter.

Use `data-spark-layer="0"` for a canvas, `"1"` for a panel, and `"2"` for a nested panel. Floating recipes default to layer `3`. Each layer paints a distinct surface, and translucent state fills respond to the surface behind them.

In `modern`, fields on layers 0 and 1 use layers 2 and 3 respectively. Fields on layer 2 use a lighter tint of layer 3. Fields on layer 3 use layer 2, including inside portalled overlays. The nearest `data-spark-layer` sets the colors. Use `data-spark-layer="0"` to reset a nested section. Focusing an editable input or textarea reveals its border without resizing the field. Hover and focus on adjacent actions leave the border transparent. Invalid fields keep their error edge. To extend this treatment, add the part that paints the box to the **Field surface** group in `patterns.css`. Keep sizing and inner controls separate.

Set `data-density="sm|default|lg"` on a document or subtree, or add the same word to its `data-layout` (for example `data-layout="outer column sm"`). Default density is `default`. Buttons with explicit `sm` and `lg` sizes use those profiles. Apply the subtree density to a portal mount outside that subtree so its controls match.

### Layout padding

Use `data-layout="sidebar column"` for a navigation rail and `data-layout="toast"` alongside `data-combo="block"` for a notification. Both follow the nearest density.

Dialog and Popover use three sections. When composing parts, put these wrappers directly inside the surface so the sections own the padding and share a single gap.

| Section | Dialog                           | Popover                            |
| ------- | -------------------------------- | ---------------------------------- |
| Header  | `modal-header row start between` | `popover-header row start between` |
| Body    | `modal-content column`           | `popover-content column`           |
| Footer  | `modal-footer row wrap`          | `popover-footer row wrap`          |

Place the title first and an inline icon Button last in the header. The end inset leaves room for the close button’s hover and focus states. Popovers use three quarters of the dialog’s horizontal inset. Omit empty sections.

The assembled components provide the close icon. Use `closeLabel` to replace it, `parts.closeTrigger` to customize the trigger, and `footer` to supply optional actions.

## Why `@layer` is plain CSS

`@layer` is a native CSS cascade feature, standardized in [CSS Cascading and Inheritance Level 5](https://www.w3.org/TR/css-cascade-5/#layering) and described by [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@layer). Browsers interpret it directly; it does not require Tailwind or a plugin. The default declaration names only Spark's own layers:

```css
@layer spark.tokens, spark.base, spark.components;
```

For normal declarations, later layers take priority over earlier ones. Normal unlayered application CSS takes priority over layered library styles. Sample selectors also use low specificity, making application overrides straightforward. The native `hidden` attribute and `.spark-hidden` use `display: none !important` deliberately: a recipe's grid/flex display must never reveal a closed overlay. Important declarations have different cascade precedence; treat these visibility rules as behavior invariants.

You can remove the layer wrappers if your project chooses another cascade strategy, but then selector specificity and source order decide overrides. Preserve the hiding rules and recheck overlays after changing that strategy.

## Optional Tailwind integration

Nothing in the default component setup imports Tailwind, uses utility classes, or loads the adapter. If your application already uses Tailwind v4, declare its layers and Spark's order **before any component CSS loads**:

```css
/* Your application's CSS entry. Configure Tailwind in your application build. */
@layer theme, base, spark.tokens, spark.base, spark.components, components, utilities;
@import 'tailwindcss';
@import './components/css/default/index.css';
@import './components/css/default/tailwind.css';
```

You can then add literal utility strings to `className` / `class` in the public wrappers, or through `parts`. Include those installed source files in your Tailwind source scanning. With this order, normal utilities override Spark's component layer. Utilities that reference Spark tokens use the selected theme's values or your own definitions. Tailwind's optional reset is the application's choice.

## Maintenance and verification

Keep functional positioning, layer indices, presence behavior, native focus indicators, and hidden inputs intact when customizing. For machine-managed element IDs, configure `parts.root.ids` where supported instead of overriding an individual part's `id`; the positioning and dismissal code queries those IDs. Dialog scrolling belongs to its fixed positioner, allowing nested inline popovers to overflow the content correctly.

Normal registry installations preserve edited files when overwrite is declined. A component reinstall leaves theme folders alone. Keep customized themes in a project-named folder so you can reinstall the default theme independently.

After distributed-source edits, run `pnpm registry:build`. `pnpm verify-imports` checks consumer-compatible imports. `pnpm test:registry` installs and builds actual React/Svelte consumers without Tailwind; `pnpm test:styling` checks functional defaults, both test themes, and optional Tailwind; `pnpm test:browser` exercises the same installed APIs across those modes. Run those three suites sequentially because they share consumer fixtures. The latter two change the theme import in each consumer's global CSS and restore the file afterward. Set `PLAYWRIGHT_CHROMIUM_EXECUTABLE` for the available browser if needed.
