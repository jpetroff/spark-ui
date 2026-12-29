# Design

Spark UI settles the small decisions, such as gaps, heights and states. This guide is about the ones left to you.

## Principles

- **Decide once.** Put a decision in a token or a pattern, not in a screen.
- **Name the meaning.** Choose by role, such as danger or supporting text, not by appearance.
- **Let context do the work.** Set density and layer on a container, not on each component.
- **Own the result.** If the system doesn’t fit the product, change the source instead of working around it.

## Start with the task

<steps>

1. **Name what the person wants to finish.** One screen, one main outcome.
2. **Pick the pattern.** See [Patterns](/docs/foundation/patterns).
3. **Arrange it.** Use a standard [layout](/docs/foundation/layouts) and set its density.
4. **Add emphasis last.** Structure should read well before color does.

</steps>

## One main action

Emphasis only works by contrast. Give each view one default button and step the others down.

<states component="button" show="rest hover active disabled" rows="variant: default secondary outline ghost">
Save
</states>

| Variant     | Use                                       |
| ----------- | ----------------------------------------- |
| `default`   | The main action of the view               |
| `secondary` | Other actions of real importance          |
| `outline`   | Triggers and actions next to fields       |
| `ghost`     | Frequent actions in toolbars and rows     |
| `inline`    | Actions inside text, inputs, tags or rows |

## Hierarchy

Use the quietest tool that works, in this order:

1. Space
2. Text size and weight
3. Text color
4. A divider
5. A new layer
6. A strong fill

## Design every state

A screen isn’t finished with ideal content. Check it empty, loading, failed, with one item, with too many items and with very long text.

## Words are part of the interface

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

- Use the same word for the same thing everywhere.
- Say what happened and what to do next. Leave out blame and apologies.

## When to extend the system

| You need                         | Do this                                        |
| -------------------------------- | ---------------------------------------------- |
| A different color or radius      | Edit a [token](/docs/guides/themes)            |
| A different look for a component | Edit its file in the theme                     |
| A different prop or default      | Edit the component’s index                     |
| Something new, used once         | Build it from layouts and tokens in your app   |
| Something new, used three times  | Make it a component and write down its pattern |
