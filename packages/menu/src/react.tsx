'use client'

import './styles.css'

import type { ComponentProps, KeyboardEvent, ReactNode, SyntheticEvent } from 'react'
import { Menu as ComponentParts } from './react/ark/index.ts'
import { ListItem, type ListItemData, type ListItemProps } from '@spark/list-item/react.tsx'
import { Button } from '@spark/button/react.tsx'
export * from './react/ark/index.ts'

/**
 * A secondary action on a menu row, such as Rename or Delete. It renders as an inline icon
 * Button at the end of the row. A menu row is a single menuitem and cannot hold focusable
 * controls, so the button is a pointer target only; give it a `key` to make it reachable from
 * the keyboard while its row is highlighted.
 */
export interface MenuItemAction {
  /** Reported to `onAction` with the row's value. */
  value: string
  /** Accessible name and tooltip. */
  label: string
  /** Icon, rendered in the shared icon slot. */
  icon: ReactNode
  /** Non-printable key that runs the action on the highlighted row, such as "Delete". */
  key?: string
  /** Disable this action only. A disabled row disables all of its actions. */
  disabled?: boolean
}

/** Editable assembled Menu. Subcomponents remain available as Menu.Root, etc. */
export interface MenuProps {
  /**
   * Trigger label. Leave it out with `triggerIcon` for a square icon-only trigger; then pass
   * parts.trigger['aria-label'].
   */
  trigger?: ReactNode
  /** Leading trigger icon, rendered in the shared icon slot. */
  triggerIcon?: ReactNode
  /**
   * Action values are reported through parts.root.onSelect. Each item renders as a ListItem: `icon`
   * sits in the same column as the trigger icon, `description` adds a second line, and `shortcut`
   * and `endIcon` go to the end of the row. Give an item `checked` to make it a checkbox item with
   * a leading checkbox mark; changes are reported through `onCheckedChange`. `actions` adds
   * inline action buttons at the end of the row, reported through `onAction`.
   */
  items: ({
    value: string
    label: string
    disabled?: boolean
    checked?: boolean
    actions?: MenuItemAction[]
  } & ListItemData)[]
  /** Called when a checkbox item (one with `checked`) is toggled. */
  onCheckedChange?: (value: string, checked: boolean) => void
  /**
   * Called when a row action runs, by pointer or by its `key` on the highlighted row. The row
   * itself is not selected and the menu stays open.
   */
  onAction?: (itemValue: string, actionValue: string) => void
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** Open/defaultOpen, onSelect, positioning and dismissal options. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children'>
    /** Button props and optional asChild composition. */
    trigger?: Omit<ComponentProps<typeof ComponentParts.Trigger>, 'children'>
    /** Positioning wrapper props. */
    positioner?: Omit<ComponentProps<typeof ComponentParts.Positioner>, 'children'>
    /** Menu surface props. */
    content?: Omit<ComponentProps<typeof ComponentParts.Content>, 'children'>
    /** Props shared by actions; values and disabled states come from items. */
    item?: Omit<
      ComponentProps<typeof ComponentParts.Item>,
      'children' | 'value' | 'disabled' | 'valueText' | 'asChild'
    >
    /** Props shared by checkbox items; checked state comes from items. */
    checkboxItem?: Omit<
      ComponentProps<typeof ComponentParts.CheckboxItem>,
      'children' | 'value' | 'disabled' | 'valueText' | 'asChild' | 'checked' | 'onCheckedChange'
    >
    /** Row layout props shared by every item; content comes from items. */
    listItem?: Omit<
      ListItemProps,
      'label' | 'description' | 'icon' | 'endIcon' | 'shortcut' | 'checkbox' | 'indicator'
    >
    /** Action text props. */
    itemText?: Omit<ComponentProps<typeof ComponentParts.ItemText>, 'children'>
  }
}

/**
 * Customize this assembly and its documented parts for your application.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/menu
 * @example
 * <Menu trigger="Actions" items={[{ value: "edit", label: "Edit" }]} />
 * <Menu triggerIcon={<MoreIcon />} parts={{ trigger: { "aria-label": "More actions" } }} items={[{ value: "edit", label: "Edit", icon: <EditIcon />, shortcut: "⌘E" }]} />
 * <Menu trigger="View" items={[{ value: "grid", label: "Show grid", checked: grid }]} onCheckedChange={(value, checked) => setGrid(checked)} />
 * <Menu trigger="Files" items={[{ value: "a.txt", label: "a.txt", actions: [{ value: "delete", label: "Delete", icon: <TrashIcon />, key: "Delete" }] }]} onAction={(file, action) => remove(file)} />
 */
export const Menu = Object.assign(function Menu({
  trigger,
  triggerIcon,
  items,
  onCheckedChange,
  onAction,
  parts = {},
}: MenuProps) {
  const iconOnly = (trigger == null || trigger === '') && triggerIcon != null

  // Row actions keep the pointer to themselves, so the row is not selected under them.
  const stop = (event: SyntheticEvent) => event.stopPropagation()

  // A key named by an action runs it on the highlighted row; zag ignores non-printable keys
  // it does not handle, so this runs after its own navigation.
  function runActionKey(event: KeyboardEvent<HTMLDivElement>) {
    parts.content?.onKeyDown?.(event)
    if (event.defaultPrevented) return
    const highlighted = event.currentTarget.querySelector('[data-highlighted]')
    const item = items.find((entry) => entry.value === highlighted?.getAttribute('data-value'))
    const action = item?.actions?.find((entry) => entry.key === event.key && !entry.disabled)
    if (!item || item.disabled || !action) return
    event.preventDefault()
    onAction?.(item.value, action.value)
  }
  return (
    <ComponentParts.Root {...parts.root}>
      <ComponentParts.Trigger data-icon-only={iconOnly ? '' : undefined} {...parts.trigger}>
        <ListItem icon={triggerIcon} label={trigger} />
      </ComponentParts.Trigger>
      <ComponentParts.Positioner {...parts.positioner}>
        <ComponentParts.Content {...parts.content} onKeyDown={runActionKey}>
          {items.map((item) => {
            const keys = item.actions?.flatMap((action) => (action.key ? [action.key] : []))
            // Hidden from assistive technology: the row is one menuitem, and its keyboard
            // path is announced through aria-keyshortcuts instead.
            const actions = item.actions?.length ? (
              <span className="spark-menu-item-actions" aria-hidden="true">
                {item.actions.map((action) => (
                  <Button.Root
                    key={action.value}
                    variant="inline"
                    data-icon-only=""
                    tabIndex={-1}
                    aria-label={action.label}
                    title={action.key ? `${action.label} (${action.key})` : action.label}
                    disabled={item.disabled || action.disabled}
                    onPointerDown={stop}
                    // Keep focus on the menu, so arrow keys keep working after a click.
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={(event) => {
                      stop(event)
                      onAction?.(item.value, action.value)
                    }}
                  >
                    <span data-slot="icon" aria-hidden="true">
                      {action.icon}
                    </span>
                  </Button.Root>
                ))}
              </span>
            ) : undefined
            const row = (
              <ListItem
                {...parts.listItem}
                aria-keyshortcuts={keys?.length ? keys.join(' ') : undefined}
                icon={item.icon}
                endIcon={item.endIcon}
                description={item.description}
                shortcut={item.shortcut}
                indicator={actions}
                checkbox={item.checked !== undefined}
                label={
                  <ComponentParts.ItemText {...parts.itemText}>
                    {item.label}
                  </ComponentParts.ItemText>
                }
              />
            )
            return item.checked === undefined ? (
              <ComponentParts.Item
                {...parts.item}
                key={item.value}
                value={item.value}
                valueText={item.label}
                disabled={item.disabled}
                asChild
              >
                {row}
              </ComponentParts.Item>
            ) : (
              <ComponentParts.CheckboxItem
                {...parts.checkboxItem}
                key={item.value}
                value={item.value}
                valueText={item.label}
                disabled={item.disabled}
                checked={item.checked}
                onCheckedChange={(checked) => onCheckedChange?.(item.value, checked)}
                asChild
              >
                {row}
              </ComponentParts.CheckboxItem>
            )
          })}
        </ComponentParts.Content>
      </ComponentParts.Positioner>
    </ComponentParts.Root>
  )
}, ComponentParts)
