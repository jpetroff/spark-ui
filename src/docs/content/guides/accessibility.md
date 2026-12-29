# Accessibility

Components bring the behavior: roles, keyboard support and focus. You bring the meaning: names, structure and content.

## Who does what

<columns>
<column>

**Spark UI handles**

- Roles and states for assistive technology
- Keyboard navigation inside a component
- Moving focus into a dialog and back
- Links between a field, its hint and its error
- Reduced motion and forced colors

</column>
<column>

**You handle**

- Labels, titles and alternative text
- Heading order and landmarks
- Tab order across the page
- Contrast of colors you change
- Testing the finished screen

</column>
</columns>

## Names

- Every control needs a name. Use a visible label where you can, from a [Field](/docs/components/field) or a [Fieldset](/docs/components/fieldset) legend.
- An icon-only control needs an `aria-label` that names the action, not the icon.
- A dialog needs a title.
- A placeholder isn’t a label. It disappears as soon as someone types.

<tabs>

```tsx
<Button variant="ghost" icon={<TrashIcon />} aria-label="Delete file" />
```

```svelte
<Button variant="ghost" icon={trash} aria-label="Delete file" />
```

</tabs>

## Keyboard

Anything a pointer can do, a keyboard must do too. Tab moves between components, arrow keys move inside one, <kbd>Enter</kbd> or <kbd>Space</kbd> activates and <kbd>Esc</kbd> closes.

## Focus

By default, a control with a hover look shows that same look on keyboard focus, and other parts get a thin ring. Set `data-spark-focus="ring"` on a part or a whole page to add the full ring.

```html
<body data-spark-focus="ring">
  …
</body>
```

The full ring turns on by itself for people who ask for more contrast or use forced colors.

<states component="button" show="rest hover focus-visible" rows="variant: default outline">
Save
</states>

## Color and contrast

- Aim for 4.5:1 for text, and 3:1 for large text and icons.
- Pair every status color with a label or an icon.
- Check again after changing a token or a layer. [Colors](/docs/foundation/colors#contrast) shows the current ratios.

## Motion

When someone asks for less motion, transitions stop and popups fade without growing. If you add your own animation, respect `prefers-reduced-motion` too.

## If you change the markup

You own the source, so you can also break it. Keep these when you edit a component:

- props and refs passed down by the primitive
- hidden native inputs
- `data-*` and `aria-*` attributes
- the rules that hide closed content

## Before you ship

- [ ] Complete the main task with only the keyboard
- [ ] See where focus is at every step, and where it goes after closing a popup
- [ ] Complete the task with a screen reader
- [ ] Zoom to 200% without losing content
- [ ] Turn on reduced motion and forced colors
