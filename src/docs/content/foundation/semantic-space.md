# Semantic space

Space is named after the relationship it shows, not its size. Pick the token by asking what the two things are to each other.

## Closer means more related

Gaps grow as the relationship gets weaker: parts of one control, then blocks in a panel, then sections of a page.

| Relationship                          | Token                              |
| ------------------------------------- | ---------------------------------- |
| An icon and its label                 | <token name="space-content-gap" /> |
| A label, its control and its hint     | <token name="space-field-gap" />   |
| Blocks stacked in a panel             | <token name="space-stack-gap" />   |
| Sections of a page                    | <token name="space-section-gap" /> |
| A panel’s edge and its content        | <token name="space-panel-inset" /> |
| A list’s edge and its rows            | <token name="space-list-inset" />  |
| A control’s border and its first icon | <token name="space-row-inline" />  |

## The row is the unit

<token name="size-row-min" /> is the minimum height of a button, an input and a list row, and the width of an icon-only button. Because they share it, controls line up without manual adjustment.

Layout padding follows the row: the major step is about half of it and the minor step about a quarter. See [Layouts](/docs/foundation/layouts).

## The icon column

A leading icon starts at the same distance from the edge in a button, an input and a dropdown row. List rows subtract the inset of their list, so icons in an open menu line up with the icon in its trigger.

## Density

A density profile sets row height, icon size, type and space together. Set it on a container and everything inside follows. A nested profile replaces the outer one.

```html
<form data-density="default">
  <aside data-density="sm">…</aside>
</form>
```

| Modern theme, in pixels | `sm` | `default` | `lg` |
| ----------------------- | ---- | --------- | ---- |
| Row height              | 28   | 36        | 42   |
| Icon                    | 18   | 18        | 20   |
| Content gap             | 6    | 8         | 10   |
| Stack gap               | 8    | 12        | 16   |
| Panel inset             | 12   | 16        | 24   |

<states component="button" variant="outline" show="rest" rows="size: sm default lg">
Save
</states>

Choose density by context, not by screen size: `sm` for toolbars, side panels and popovers, `default` for forms and pages, `lg` for a few prominent controls.

> [!IMPORTANT]
> A popup rendered in a portal leaves its container and loses the container’s density. Set the same density on the portal mount.

## All space and size tokens

<tokens match="space-* size-*" data-layout="bleed" />

Values are for the modern theme at default density.
