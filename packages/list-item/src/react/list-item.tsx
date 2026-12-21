import { Fragment, type ComponentProps, type ComponentType, type ReactNode } from 'react'
import { cn } from '@spark/utils/spark-utils.ts'
import {
  checkboxPaths,
  checkboxState,
  classes,
  type ListItemChecked,
  type ListItemSection,
  listSections,
} from '../common/anatomy.ts'

type SpanProps = ComponentProps<'span'>

/**
 * Row container: a `data-combo="block"` row. Spreads every prop, including ref, so a host can
 * merge its role, ids, ARIA, data-* state and handlers onto it, and a `data-combo` prop such as
 * "block sm" replaces the default.
 */
export function ListItemRoot({ className, ...props }: SpanProps) {
  return <span data-combo="block" {...props} className={cn(classes.root, className)} />
}

/** Leading column: checkbox mark and icon, centered on the label line. */
export function ListItemLeading({ className, ...props }: SpanProps) {
  return <span data-combo="leading" {...props} className={cn(classes.leading, className)} />
}

export type ListItemCheckboxProps = Omit<SpanProps, 'children'> & {
  /** Static state. Leave it out to follow the row's data-state (checked, indeterminate). */
  checked?: ListItemChecked
}

/** Display-only checkbox mark; the host row owns the checked state and the interaction. */
export function ListItemCheckbox({ className, checked, ...props }: ListItemCheckboxProps) {
  return (
    <span
      data-slot="checkmark"
      aria-hidden="true"
      data-state={checkboxState(checked)}
      {...props}
      className={cn(classes.checkbox, className)}
    >
      <span data-slot="checkmark-box">
        <svg viewBox="0 0 16 16" data-mark="check" focusable="false">
          <path d={checkboxPaths.check} />
        </svg>
        <svg viewBox="0 0 16 16" data-mark="indeterminate" focusable="false">
          <path d={checkboxPaths.dash} />
        </svg>
      </span>
    </span>
  )
}

export type ListItemContentProps = SpanProps & {
  /** Style every line after the first as a description: smaller and secondary. */
  multiline?: boolean
}

/** Text column; takes the remaining inline space. Each child is one clipped line. */
export function ListItemContent({ className, multiline = false, ...props }: ListItemContentProps) {
  return (
    <span
      data-combo={multiline ? 'mid multiline' : 'mid'}
      {...props}
      className={cn(classes.content, className)}
    />
  )
}

/** First line, clipped with an ellipsis. */
export function ListItemLabel({ className, ...props }: SpanProps) {
  return <span {...props} className={cn(classes.label, className)} />
}

/** Optional second line, clipped with an ellipsis; needs a `multiline` Content. */
export function ListItemDescription({ className, ...props }: SpanProps) {
  return <span {...props} className={cn(classes.description, className)} />
}

/** Keyboard shortcut chip. */
export function ListItemShortcut({ className, ...props }: ComponentProps<'kbd'>) {
  return <kbd {...props} className={cn(classes.shortcut, className)} />
}

/** Trailing column: shortcut, end icon and the host's indicator, centered on the label line. */
export function ListItemTrailing({ className, ...props }: SpanProps) {
  return <span data-combo="trailing" {...props} className={cn(classes.trailing, className)} />
}

export type ListItemDividerProps = Omit<SpanProps, 'children'>

/** A non-focusable rule. Hide decorative rules from assistive technology inside a listbox. */
export function ListItemDivider({ className, ...props }: ListItemDividerProps) {
  return (
    <span role="separator" data-slot="list-divider" {...props} className={cn(classes.divider, className)} />
  )
}

type GroupPart = ComponentType<{ children: ReactNode }>

/** Keep the host's group and label IDs together, without adding headings to its collection. */
export function ListItemGroups<T extends ListItemSection & { value: string }>({
  items,
  host: { ItemGroup, ItemGroupLabel, Separator },
  children,
}: {
  items: T[]
  host: { ItemGroup: GroupPart; ItemGroupLabel: GroupPart; Separator?: ComponentType }
  children: (item: T) => ReactNode
}) {
  // Menu exposes a semantic separator. A listbox only accepts options and groups.
  const divider = Separator ? <Separator /> : <ListItemDivider aria-hidden="true" />
  return listSections(items).map(({ label, rows }, index) => {
    const content = rows.map((item, i) => (
      <Fragment key={item.value}>
        {i > 0 && item.dividerBefore && divider}
        {children(item)}
      </Fragment>
    ))
    return (
      <Fragment key={index}>
        {index > 0 && divider}
        {label ? (
          <ItemGroup>
            <ItemGroupLabel>{label}</ItemGroupLabel>
            {content}
          </ItemGroup>
        ) : content}
      </Fragment>
    )
  })
}
