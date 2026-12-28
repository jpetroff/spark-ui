# Writing documentation

Every element you can use on a documentation page, with the Markdown that produces it. This page isn’t listed in the sidebar.

Files in `src/docs/content/` are pages. Tags that stand on their own need their own line, with a blank line before the first and after the last. Inline tags such as `<token />` work anywhere in the text.

## Text

A paragraph can hold **strong text**, _emphasis_, ~~removed text~~, `inline code`, a [link to another page](/docs/guides/themes), an [external link](https://ark-ui.com) and keys such as <kbd>⌘</kbd> <kbd>K</kbd>. The first paragraph after the page title is set larger, as a lead.

```md
A paragraph can hold **strong text**, _emphasis_, `inline code`,
a [link](/docs/guides/themes) and keys such as <kbd>⌘</kbd> <kbd>K</kbd>.
```

### Third-level heading

Second- and third-level headings appear in the table of contents. Point at a heading to get a link to it.

#### Fourth-level heading

Use it for short groups inside a section. It stays out of the table of contents.

### Lists

- Name the component before its parts.
- Describe behavior in the present tense:
  - what the reader does
  - what the component answers
- Link the first mention of another component.

1. Install the component.
2. Import a theme once.
3. Render the component.

- [x] Props documented
- [ ] Keyboard behavior documented

```md
- Name the component before its parts.
  - Nested item

1. Install the component.

- [x] Props documented
- [ ] Keyboard behavior documented
```

### Quotes, details and footnotes

> Components never read the palette directly. Tokens give every color a role.

<details>
<summary>Why is this hidden?</summary>

Use details for material that most readers can skip.

</details>

Footnotes hold a source or an aside.[^1]

```md
> Components never read the palette directly.

<details>
<summary>Why is this hidden?</summary>

Use details for material that most readers can skip.

</details>

Footnotes hold a source or an aside.[^1]

[^1]: Put definitions at the end of the file.
```

### Tables

| Prop      | Default   | Use                                          |
| --------- | --------- | -------------------------------------------- |
| `variant` | `default` | Visual weight of the action                  |
| `size`    | `default` | Density of the button                        |
| `loading` | `false`   | Keeps focus and ignores clicks while waiting |

### Images

Text in quotes after the address becomes a caption.

```md
![Alternative text for people who can’t see the image](/diagram.png 'Caption')
```

## Width

Text and elements share one column. Add `data-layout="bleed"` to a tag to extend it into the margins on both sides. On narrow screens there are no margins to use, so the tag keeps the width of the text.

<preview example="button/slots" align="center" data-layout="bleed" />

```md
<preview example="button/slots" align="center" data-layout="bleed" />
```

It works on `preview`, `states`, `tokens`, `palette`, `contrast`, `columns`, `compare`, `cards`, `files`, `steps`, `tabs` and `reference`. Put a `div` around Markdown that has no tag, such as a table, an image or a code block.

<div data-layout="bleed">

| Region        | Width                                | Narrow screens              |
| ------------- | ------------------------------------ | --------------------------- |
| Pages         | Fixed                                | Behind the All pages button |
| Content       | Fixed maximum, centered in its space | Full width                  |
| Contents list | Fixed                                | Hidden                      |

</div>

```md
<div data-layout="bleed">

| Region | Width |
| ------ | ----- |
| Pages  | Fixed |

</div>
```

## Callouts

> [!NOTE]
> Background that helps, with **Markdown** and <token name="color-text-info" /> inside.

> [!TIP]
> A better or shorter way to do something.

> [!IMPORTANT]
> Something the reader needs in order to succeed.

> [!WARNING] Icon-only buttons need a name
> Add an `aria-label`, or a screen reader announces only “button”.

> [!CAUTION]
> An action that loses data or can’t be undone.

```md
> [!WARNING] Icon-only buttons need a name
> Add an `aria-label`, or a screen reader announces only “button”.
```

Leave the title out to use the name of the callout.

## Code

A fence takes a title and highlighted lines. Blocks over 20 lines start collapsed.

```tsx title="app.tsx" {4,6-8}
import { Button } from '@/components/ui/button'

export function Toolbar({ save, saving }: ToolbarProps) {
  const label = saving ? 'Saving…' : 'Save'
  return (
    <Button loading={saving} onClick={save}>
      {label}
    </Button>
  )
}
```

```diff title="theme.css"
 :root {
-  --radius-control: 0.375rem;
+  --radius-control: 0.5rem;
 }
```

````md
```tsx title="app.tsx" {4,6-8}
import { Button } from '@/components/ui/button'
```
````

Highlighted languages are `tsx`, `ts`, `js`, `svelte`, `css`, `html`, `json`, `bash`, `md` and `diff`.

### Framework tabs

The choice applies to every pair of tabs on the site. Fences in other languages show in both tabs.

<tabs>

```tsx
<Button onClick={save}>Save</Button>
```

```svelte
<Button onclick={save}>Save</Button>
```

</tabs>

````md
<tabs>

```tsx
<Button onClick={save}>Save</Button>
```

```svelte
<Button onclick={save}>Save</Button>
```

</tabs>
````

## Live components

### Examples

`example` names a file. It’s looked up in `src/docs/examples/` first, then in `packages/<component>/src/examples/`. Add `code` to show its source in both frameworks.

<preview example="button/slots" code />

```md
<preview example="button/slots" code />
```

### One component in one state

`component` needs no example file. Put the label on its own line inside the tag.

<preview component="button" variant="outline" state="hover" align="center">
Save changes
</preview>

```md
<preview component="button" variant="outline" state="hover" align="center">
Save changes
</preview>
```

| Attribute                 | Effect                                                                        |
| ------------------------- | ----------------------------------------------------------------------------- |
| `state`                   | Holds `hover`, `active`, `focus` or `focus-visible`                           |
| `target`                  | Selector of the element that gets the state. The default is the first control |
| `layer`                   | Surface behind the component, `0` to `3`                                      |
| `density`                 | `sm` or `lg`                                                                  |
| `align`                   | `center` or `end`                                                             |
| `height`                  | Minimum height in pixels, for components that open a popup                    |
| `static`                  | Turns the preview into a picture, without focus or clicks                     |
| `props`                   | JSON for nested or camelCase props                                            |
| `export`                  | Another export of the package, such as `Textarea` in `input`                  |
| Any other, in `component` | Passed as a prop. `defaultChecked`, `defaultOpen` and `defaultValue` work too |

<preview component="switch" defaultChecked layer="1">
Email me about replies
</preview>

```md
<preview component="switch" defaultChecked layer="1">
Email me about replies
</preview>
```

### An open popup

States that take markup need an example. This one is `src/docs/examples/menu/open.svelte`. Add `static` to anything that opens by itself: the preview then works like a picture and can’t take focus from the reader.

<preview example="menu/open" height="220" static />

```md
<preview example="menu/open" height="220" static />
```

### All states at once

<states component="button" show="rest hover active focus-visible disabled loading" rows="variant: default outline ghost">
Save
</states>

```md
<states component="button" show="rest hover active focus-visible disabled loading" rows="variant: default outline ghost">
Save
</states>
```

Pointer and focus states are held in place. Every other name in `show` is a prop to switch on. `rows` is optional.

<states component="checkbox" show="rest hover focus-visible defaultChecked disabled">
Remember me
</states>

### Labels on parts

`part` matches `data-part` or `data-slot`. Use `target` for any other selector. On narrow screens the labels become numbers with a legend.

<preview component="button" props='{"shortcut":"⌘E"}' variant="outline">
Export report
<pin target=".spark-button-label" side="top">Label</pin>
<pin target=".spark-button-shortcut" side="right">Shortcut</pin>
<pin target=".spark-button" side="bottom">Container</pin>
</preview>

```md
<preview component="button" props='{"shortcut":"⌘E"}' variant="outline">
Export report
<pin target=".spark-button-label" side="top">Label</pin>
<pin target=".spark-button-shortcut" side="right">Shortcut</pin>
<pin target=".spark-button" side="bottom">Container</pin>
</preview>
```

Labels on one side move apart when they would overlap.

<preview example="menu/open" static>
<pin part="trigger" side="top">Trigger</pin>
<pin part="content" side="right">Content</pin>
<pin part="item" side="left">Item</pin>
</preview>

## Color and tokens

### Token pills

Use <token name="color-text-info" /> for informative text and <token name="radius-control" /> for corners. A click copies the variable.

| Role                                      | Use                                        |
| ----------------------------------------- | ------------------------------------------ |
| <token name="color-text-info" />          | Something is in progress, or worth knowing |
| <token name="color-text-success" />       | A favorable outcome                        |
| <token name="color-text-warning" />       | Caution, before a mistake happens          |
| <token name="color-text-danger" />        | An error or a destructive action           |
| <token name="color-background-neutral" /> | Secondary buttons, triggers and toggles    |

```md
Use <token name="color-text-info" /> for informative text.
```

### Token tables

Names, values and descriptions come from the comments in the theme’s `tokens.css`. `*` stands for any text, and spaces separate several patterns.

<tokens match="color-background-layer-* radius-*" />

```md
<tokens match="color-background-layer-* radius-*" />
```

### Palettes

Click a step to copy it in the chosen format.

<palette names="stone-neutral info" />

```md
<palette names="stone-neutral info" />
```

Choose a few steps and the `grid` layout for charts and comparisons.

<palette names="info success warning danger teal peach" steps="175 275 375 450 600 750" layout="grid" />

```md
<palette names="info success warning danger" steps="175 275 375" layout="grid" />
```

### Contrast

<contrast text="color-text-secondary" surface="color-background-layer-1" />

```md
<contrast text="color-text-secondary" surface="color-background-layer-1" />
```

## Guidance

### Do and don’t

<compare>
<do>

<preview component="button">
Delete project
</preview>

Name the action, so the label makes sense on its own.

</do>
<dont>

<preview component="button">
OK
</preview>

Don’t make people reread the dialog to learn what a button does.

</dont>
</compare>

```md
<compare>
<do>

<preview component="button">
Delete project
</preview>

Name the action, so the label makes sense on its own.

</do>
<dont>

…

</dont>
</compare>
```

### Steps

<steps>

1. **Install the component**

   ```bash
   pnpm dlx shadcn@latest add @spark/button-react
   ```

2. **Import a theme once**

   Do this globally, so popups get the tokens too.

3. **Render the component**

</steps>

```md
<steps>

1. **Install the component**

   Indent text and code to keep them in the step.

2. **Import a theme once**

</steps>
```

### Columns

<columns>
<column>

**When to use**

- The action changes something.
- The action submits a form.

</column>
<column>

**When not to use**

- The action opens another page. Use a link.

</column>
</columns>

```md
<columns>
<column>

**When to use**

</column>
<column>

**When not to use**

</column>
</columns>
```

### Cards

<cards>
<card title="Themes" href="/docs/guides/themes">
Tokens, surfaces and density
</card>
<card title="Composition" href="/docs/guides/composition">
Parts, slots and objects
</card>
<card title="Accessibility" href="/docs/guides/accessibility">
Names, focus and contrast
</card>
</cards>

```md
<cards>
<card title="Themes" href="/docs/guides/themes">
Tokens, surfaces and density
</card>
</cards>
```

### File trees

<files>

- components
  - ui
    - button
      - **index.tsx**
      - styles.css
- app.tsx

</files>

```md
<files>

- components
  - ui
    - **index.tsx**

</files>
```

### Badges

<badge type="new" /> <badge type="beta" /> <badge type="stable">Since 1.2</badge> <badge type="deprecated" /> <badge>Internal</badge>

```md
<badge type="new" /> <badge type="stable">Since 1.2</badge>
```

## Component reference

Shows a page of `packages/llm/docs/` in both frameworks. `page` is `props`, `parts`, `css` or `usage`.

<reference component="button" page="parts" />

```md
<reference component="button" page="parts" />
```

[^1]: Put definitions at the end of the file.
