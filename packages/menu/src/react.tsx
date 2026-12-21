'use client'

import './styles.css'

import { ListItem, type ListItemSection } from '@spark/list-item/react.tsx'
import { Fragment, isValidElement } from 'react'
import type { ComponentProps, KeyboardEvent, ReactNode, SyntheticEvent } from 'react'
import { Menu as ComponentParts } from './react/ark/index.ts'
import { Button } from '@spark/button/react.tsx'
import { cn } from '@spark/utils/spark-utils.ts'
export * from './react/ark/index.ts'

const present = (node: ReactNode) => node != null && node !== false && node !== ''

/** Decorative checkbox mark drawn by the shared checkmark (base.css); it follows the data-state of the row around it. */
function Checkmark() {
  return (
    <span data-slot="checkmark" aria-hidden="true">
      <span data-slot="checkmark-box">
        <svg viewBox="0 0 16 16" data-mark="check" focusable="false">
          <path d="M3.5 8.5l3 3 6-7" />
        </svg>
        <svg viewBox="0 0 16 16" data-mark="indeterminate" focusable="false">
          <path d="M4 8h8" />
        </svg>
      </span>
    </span>
  )
}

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

/**
 * One menu row. `icon` sits in the same column as the trigger icon, `description` adds a second
 * line, and `shortcut`, `endIcon` and `actions` go to the end of the row.
 */
export interface MenuItemData extends ListItemSection {
  /** Reported through parts.root.onSelect, or onCheckedChange for a checkbox item. */
  value: string
  /** First line, rendered in Menu.ItemText. */
  label: string
  /** Second line under the label, clipped with an ellipsis. */
  description?: string
  /** Leading icon, rendered in the shared icon slot. */
  icon?: ReactNode
  /** Trailing icon, rendered in the shared icon slot. */
  endIcon?: ReactNode
  /** Keyboard shortcut shown as a chip, such as "⌘K". */
  shortcut?: string
  disabled?: boolean
  /** Makes the row a checkbox item with a leading checkbox mark. */
  checked?: boolean
  /** Inline action buttons at the end of the row, reported through `onAction`. */
  actions?: MenuItemAction[]
}

/** Props of one row slot (a `data-combo` part); content comes from the item. */
type MenuSlotProps = Omit<ComponentProps<'span'>, 'children'>

/** Editable assembled Menu. Subcomponents remain available as Menu.Root, etc. */
export interface MenuProps {
  /**
   * What opens the menu. An element, such as `<Button>` or your own component, renders as the
   * trigger itself and keeps all of its own look; it receives the trigger's props and ref, so it
   * must spread props onto one focusable element. Text renders as plain text in a native button.
   * Put Menu.Indicator inside your element for a caret that follows the open state.
   */
  trigger: ReactNode
  /**
   * Action values are reported through parts.root.onSelect. Each item is a `data-combo` row: a
   * leading slot (checkbox mark and icon), a mid slot (label and description) and a trailing slot
   * (shortcut, end icon and actions). Give an item `checked` to make it a checkbox item;
   * changes are reported through `onCheckedChange`.
   * Set `group` on adjacent items for a section header or `dividerBefore` for a rule.
   */
  items: MenuItemData[]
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
    /** Trigger props, merged into the element given as `trigger`. */
    trigger?: Omit<ComponentProps<typeof ComponentParts.Trigger>, 'children' | 'asChild'>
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
    /** Leading slot of every row, around the checkbox mark and icon. */
    leading?: MenuSlotProps
    /** Text slot of every row, around Menu.ItemText and the description. */
    mid?: MenuSlotProps
    /** Trailing slot of every row, around the shortcut, end icon and actions. */
    trailing?: MenuSlotProps
    /** Action text props. */
    itemText?: Omit<ComponentProps<typeof ComponentParts.ItemText>, 'children'>
  }
}

/**
 * Customize this assembly and its documented parts for your application.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/menu
 * @example
 * <Menu trigger={<Button variant="outline">Actions</Button>} items={[{ value: "edit", label: "Edit" }]} />
 * <Menu trigger={<Button icon={<MoreIcon />} aria-label="More actions" />} items={[{ value: "edit", label: "Edit", icon: <EditIcon />, shortcut: "⌘E" }]} />
 * <Menu trigger="Actions" items={[{ value: "edit", label: "Edit" }]} />
 * <Menu trigger="View" items={[{ value: "grid", label: "Show grid", checked: grid }]} onCheckedChange={(value, checked) => setGrid(checked)} />
 * <Menu trigger="Files" items={[{ value: "a.txt", label: "a.txt", actions: [{ value: "delete", label: "Delete", icon: <TrashIcon />, key: "Delete" }] }]} onAction={(file, action) => remove(file)} />
 */
export const Menu = Object.assign(function Menu({
  trigger,
  items,
  onCheckedChange,
  onAction,
  parts = {},
}: MenuProps) {
  // An element becomes the trigger (asChild); anything else is text in a plain native button.
  const element = isValidElement(trigger) && trigger.type !== Fragment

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
      <ComponentParts.Trigger
        {...parts.trigger}
        asChild={element}
        className={cn(!element && 'spark-text-trigger', parts.trigger?.className)}
      >
        {trigger}
      </ComponentParts.Trigger>
      <ComponentParts.Positioner {...parts.positioner}>
        <ComponentParts.Content {...parts.content} onKeyDown={runActionKey}>
          <ListItem.Groups host={ComponentParts} items={items}>
            {(item) => {
              const keys = item.actions?.flatMap((action) => (action.key ? [action.key] : []))
              const checkbox = item.checked !== undefined
              const hasDescription = present(item.description)
              const hasEnd =
                present(item.shortcut) || present(item.endIcon) || !!item.actions?.length
              const row = (
                <>
                  {(checkbox || present(item.icon)) && (
                    <span data-combo="leading" {...parts.leading}>
                      {checkbox && <Checkmark />}
                      {present(item.icon) && (
                        <span data-slot="icon" aria-hidden="true">
                          {item.icon}
                        </span>
                      )}
                    </span>
                  )}
                  <span data-combo={hasDescription ? 'mid multiline' : 'mid'} {...parts.mid}>
                    <ComponentParts.ItemText {...parts.itemText}>
                      {item.label}
                    </ComponentParts.ItemText>
                    {hasDescription && <span>{item.description}</span>}
                  </span>
                  {hasEnd && (
                    <span data-combo="trailing" {...parts.trailing}>
                      {present(item.shortcut) && <kbd>{item.shortcut}</kbd>}
                      {present(item.endIcon) && (
                        <span data-slot="icon" aria-hidden="true">
                          {item.endIcon}
                        </span>
                      )}
                      {/* Hidden from assistive technology: the row is one menuitem, and its
                        keyboard path is announced through aria-keyshortcuts instead. */}
                      {item.actions?.map((action) => (
                        <Button.Root
                          key={action.value}
                          variant="inline"
                          className="spark-menu-item-action"
                          data-icon-only=""
                          tabIndex={-1}
                          aria-hidden="true"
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
                  )}
                </>
              )
              const shared = {
                value: item.value,
                valueText: item.label,
                disabled: item.disabled,
                'data-combo': 'block',
                'aria-keyshortcuts': keys?.length ? keys.join(' ') : undefined,
              }
              return checkbox ? (
                <ComponentParts.CheckboxItem
                  {...parts.checkboxItem}
                  {...shared}
                  key={item.value}
                  checked={item.checked === true}
                  onCheckedChange={(checked) => onCheckedChange?.(item.value, checked)}
                >
                  {row}
                </ComponentParts.CheckboxItem>
              ) : (
                <ComponentParts.Item {...parts.item} {...shared} key={item.value}>
                  {row}
                </ComponentParts.Item>
              )
            }}
          </ListItem.Groups>
        </ComponentParts.Content>
      </ComponentParts.Positioner>
    </ComponentParts.Root>
  )
}, ComponentParts)
