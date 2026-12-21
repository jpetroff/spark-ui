import './styles.css'

import type { ComponentProps, ReactNode } from 'react'
import { cn } from '@spark/utils/spark-utils.ts'
import {
  ListItemCheckbox,
  ListItemContent,
  ListItemDescription,
  ListItemDivider,
  ListItemGroups,
  ListItemLabel,
  ListItemLeading,
  ListItemRoot,
  ListItemShortcut,
  ListItemTrailing,
} from './react/list-item.tsx'
import type { ListItemChecked } from './common/anatomy.ts'
export type { ListItemChecked, ListItemSection } from './common/anatomy.ts'
export type {
  ListItemCheckboxProps,
  ListItemContentProps,
  ListItemDividerProps,
} from './react/list-item.tsx'

/** Optional row content for list data. Spread it into your item data next to `value` and `label`. */
export interface ListItemData {
  /** Second line under the label, clipped with an ellipsis. */
  description?: string
  /** Leading icon, rendered in the shared icon slot. */
  icon?: ReactNode
  /** Trailing icon, rendered in the shared icon slot. */
  endIcon?: ReactNode
  /** Keyboard shortcut shown as a chip, such as "⌘K". */
  shortcut?: string
}

/** Editable assembled ListItem. Subcomponents remain available as ListItem.Root, etc. */
export interface ListItemProps extends Omit<ComponentProps<'span'>, 'children'> {
  /** A compact section label with the same inline alignment and slots as a regular row. */
  variant?: 'default' | 'header'
  /** First line. Hosts pass their own text part here, such as Select.ItemText. */
  label?: ReactNode
  /** Second line, clipped with an ellipsis. Its row grows by one line and keeps its padding. */
  description?: ReactNode
  /** Leading icon, rendered in the shared icon slot. */
  icon?: ReactNode
  /** Trailing icon, rendered in the shared icon slot. */
  endIcon?: ReactNode
  /** Keyboard shortcut chip. */
  shortcut?: ReactNode
  /** Show a checkbox mark before the icon. */
  checkbox?: boolean
  /** Static checkbox state. Leave it out to follow the host row's data-state. */
  checked?: ListItemChecked
  /** Host-owned trailing marker, such as Select.ItemIndicator or Select.Indicator. */
  indicator?: ReactNode
  /**
   * Trailing controls for a standalone row, such as an inline Button or Menu trigger.
   * Keep focusable controls outside menu items and listbox options.
   */
  actions?: ReactNode
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** Row container; applied after the props passed to ListItem itself, classes combined. */
    root?: Omit<ComponentProps<typeof ListItemRoot>, 'children'>
    /** Leading column around the checkbox and icon. */
    leading?: Omit<ComponentProps<typeof ListItemLeading>, 'children'>
    /** Checkbox mark. */
    checkbox?: Omit<ComponentProps<typeof ListItemCheckbox>, 'checked'>
    /** Text column. */
    content?: Omit<ComponentProps<typeof ListItemContent>, 'children'>
    /** First line. */
    label?: Omit<ComponentProps<typeof ListItemLabel>, 'children'>
    /** Second line. */
    description?: Omit<ComponentProps<typeof ListItemDescription>, 'children'>
    /** Shortcut chip. */
    shortcut?: Omit<ComponentProps<typeof ListItemShortcut>, 'children'>
    /** Trailing column around the shortcut, end icon, indicator and actions. */
    trailing?: Omit<ComponentProps<typeof ListItemTrailing>, 'children'>
  }
}

const present = (node: ReactNode) => node != null && node !== false && node !== ''

/**
 * Row layout: [checkbox] [icon] label / description [shortcut] [end icon] [indicator] [actions],
 * drawn with the theme's `data-combo` row layout (block, leading, mid, trailing). It has no
 * behavior of its own. Spacing comes from the theme density tokens, so a ListItem lines up with
 * Menu, Select and Button rows.
 * @example
 * <ListItem icon={<FileIcon />} label="Open" shortcut="⌘O" />
 */
export const ListItem = Object.assign(
  function ListItem({
    variant,
    label,
    description,
    icon,
    endIcon,
    shortcut,
    checkbox = false,
    checked,
    indicator,
    actions,
    parts = {},
    className,
    ...props
  }: ListItemProps) {
    const hasDescription = present(description)
    const hasIcon = present(icon)
    const hasEndIcon = present(endIcon)
    const hasShortcut = present(shortcut)
    const hasIndicator = present(indicator)
    const hasActions = present(actions)
    return (
      <ListItemRoot
        data-variant={variant}
        data-has-actions={hasActions ? '' : undefined}
        {...props}
        {...parts.root}
        className={cn(className, parts.root?.className)}
      >
        {(checkbox || hasIcon) && (
          <ListItemLeading {...parts.leading}>
            {checkbox && <ListItemCheckbox {...parts.checkbox} checked={checked} />}
            {hasIcon && (
              <span data-slot="icon" aria-hidden="true">
                {icon}
              </span>
            )}
          </ListItemLeading>
        )}
        {(present(label) || hasDescription) && (
          <ListItemContent multiline={hasDescription} {...parts.content}>
            <ListItemLabel {...parts.label}>{label}</ListItemLabel>
            {hasDescription && (
              <ListItemDescription {...parts.description}>{description}</ListItemDescription>
            )}
          </ListItemContent>
        )}
        {(hasShortcut || hasEndIcon || hasIndicator || hasActions) && (
          <ListItemTrailing {...parts.trailing}>
            {hasShortcut && <ListItemShortcut {...parts.shortcut}>{shortcut}</ListItemShortcut>}
            {hasEndIcon && (
              <span data-slot="icon" aria-hidden="true">
                {endIcon}
              </span>
            )}
            {indicator}
            {hasActions && actions}
          </ListItemTrailing>
        )}
      </ListItemRoot>
    )
  },
  {
    Root: ListItemRoot,
    Divider: ListItemDivider,
    Groups: ListItemGroups,
    Leading: ListItemLeading,
    Checkbox: ListItemCheckbox,
    Content: ListItemContent,
    Label: ListItemLabel,
    Description: ListItemDescription,
    Shortcut: ListItemShortcut,
    Trailing: ListItemTrailing,
  },
)
