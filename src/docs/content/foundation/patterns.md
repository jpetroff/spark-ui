# Patterns

A pattern is a repeated answer to a repeated task. Start from what the person is doing, then pick the components.

## Collect a value

Wrap every control in a [Field](/docs/components/field). It connects the label, hint and error, so the control only handles the value. Group related choices in a [Fieldset](/docs/components/fieldset).

<preview example="field/object" />

- Keep the person’s input when it’s rejected.
- Say how to fix the value, next to the value.

## Choose from a set

| Situation                              | Use                                                                                          |
| -------------------------------------- | -------------------------------------------------------------------------------------------- |
| One setting, on or off                 | [Switch](/docs/components/switch) or [Checkbox](/docs/components/checkbox)                   |
| One of a few, all worth seeing         | [RadioGroup](/docs/components/radio-group) or [SegmentGroup](/docs/components/segment-group) |
| One or several of many                 | [Select](/docs/components/select)                                                            |
| Many options, and people know the name | [Combobox](/docs/components/combobox)                                                        |
| An action, not a value                 | [Menu](/docs/components/menu)                                                                |

## Interrupt or stay in context

Use the least disruptive surface that fits the task.

| Task                                 | Use                                 | Blocks the page |
| ------------------------------------ | ----------------------------------- | --------------- |
| Explain a control in a few words     | [Tooltip](/docs/components/tooltip) | No              |
| Adjust something next to its trigger | [Popover](/docs/components/popover) | No              |
| Work through a longer side task      | [Drawer](/docs/components/drawer)   | Usually         |
| Make a decision before continuing    | [Dialog](/docs/components/dialog)   | Yes             |

- Closing isn’t saving. Name the action that commits the change.
- Never put required information in a tooltip.

## Show a collection

- **One line of meaning per item:** [ListItem](/docs/components/list-item).
- **Several labeled values and actions per item:** [StructuredList](/docs/components/structured-list), which stacks in narrow containers.
- **Comparing values across items:** [Table](/docs/components/table).

All three share the same [row](/docs/foundation/layouts#rows), dividers and header alignment.

## Wait for something

- Use [Skeleton](/docs/components/skeleton) when you know the shape of the content but not how long it takes.
- Use [Progress](/docs/components/progress) when you can measure the work.
- Use `loading` on a [Button](/docs/components/button) while its own action runs.

Loading ends in content, an empty state or an error. Design all three.

<preview example="skeleton/object" />

## Report a result

- Show an error where it can be fixed.
- Use a [Toast](/docs/components/toast) to confirm something that’s done and needs no answer.
- Don’t rely on a toast for anything people need later. It disappears.
