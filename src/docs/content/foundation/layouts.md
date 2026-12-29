# Layouts

Describe a box with keywords and let the theme supply the measurements. `data-layout` arranges panels, bars and groups. `data-combo` arranges a single row.

## Boxes

A layout combines up to four choices: padding, direction, alignment and density.

```html
<header data-layout="wide oneline row">…</header>
```

| Choice      | Keywords                                      | Decides                                      |
| ----------- | --------------------------------------------- | -------------------------------------------- |
| Padding     | `wide`, `narrow`, `outer`, `sidebar`          | Which sides get the major and the minor step |
| Direction   | `row`, `column`, `grid`, `frame`              | How children flow, and the gap between them  |
| Arrangement | `start`, `end`, `baseline`, `between`, `wrap` | Alignment and wrapping                       |
| Density     | `sm`, `default`, `lg`                         | The size profile of everything inside        |

- Use one padding keyword, one direction, one alignment and one density at most.
- `oneline` makes a box at least one row tall and centers its content.
- On a child, `grow` takes the free space and `push` moves it to the end of the row.
- Padding without a keyword is zero. A box never adds space you didn’t ask for.

## Standard layouts

Start with one of these before composing your own.

| Layout        | Keywords             | Use                              |
| ------------- | -------------------- | -------------------------------- |
| Bar           | `wide oneline row`   | Header or status line            |
| Toolbar       | `wide row wrap`      | Controls that may wrap           |
| Panel         | `outer column`       | Card or padded body              |
| Sidebar       | `sidebar column`     | Navigation                       |
| Form row      | `outer row wrap end` | Fields side by side              |
| Callout       | `wide row start`     | Icon beside a block of text      |
| Card grid     | `grid`               | As many equal columns as fit     |
| Frame         | `frame`              | Shell of stacked bars and panels |
| Compact panel | `outer column sm`    | Panel with small controls        |

## Rows

Buttons, menu items, options and list items share one row with three positions. Learn it once and every list reads the same way.

<preview example="list-item/slots">
<pin target="[data-combo~='leading']" side="top">Leading</pin>
<pin target="[data-combo~='mid']" side="bottom">Mid</pin>
<pin target="[data-combo~='trailing']" side="top">Trailing</pin>
</preview>

- **Leading** holds an icon, a checkbox mark or an avatar.
- **Mid** holds the label and an optional description. It takes the free space and cuts long text.
- **Trailing** holds a shortcut, a state or an action.

A one-line row is exactly one row tall. A description adds a line and keeps the same margins. Use [ListItem](/docs/components/list-item) for rows that only display something, and let [Menu](/docs/components/menu), [Select](/docs/components/select) or [Listbox](/docs/components/listbox) render interactive ones.

## Overlay sections

Dialogs and popovers have a header, content and a footer. Each section owns its padding, so you can leave one out without fixing the others.

```html
<div data-layout="modal-header row start between">…</div>
<div data-layout="modal-content column">…</div>
<div data-layout="modal-footer row wrap">…</div>
```

Popovers use `popover-header`, `popover-content` and `popover-footer`, with a smaller inset.

## When keywords aren’t enough

Use your own CSS or Tailwind for size, position, overflow and one-off grids. Keywords have the lowest priority, so a class always wins.
