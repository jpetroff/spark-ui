'use client'

import './styles.css'
import { createContext, useContext, type ComponentProps, type CSSProperties } from 'react'
import { cn } from '@spark/utils/spark-utils.ts'
import { columnTemplate, resolveColumn, type Columns } from './common/columns.ts'

export type { StructuredListColumn } from './common/columns.ts'

const ColumnContext = createContext<Columns>([])
type BlockProps = ComponentProps<'div'>
type RootProps = BlockProps & { columns: Columns }

function Root({ columns, children, className, ...props }: RootProps) {
  return (
    <ColumnContext.Provider value={columns}>
      <div
        role="list"
        data-structured-list="root"
        {...props}
        className={cn('spark-structured-list', className)}
      >
        <div
          data-structured-list="layout"
          style={{ '--s-structured-list--columns': columnTemplate(columns) } as CSSProperties}
        >
          {children}
        </div>
      </div>
    </ColumnContext.Provider>
  )
}

function Header({ className, ...props }: BlockProps) {
  return (
    <div
      aria-hidden="true"
      data-structured-list="header"
      data-tabular="header"
      {...props}
      className={cn('spark-structured-list-header', className)}
    />
  )
}

function HeaderCell({ className, ...props }: BlockProps) {
  return (
    <div
      data-structured-list="header-cell"
      data-tabular="heading"
      {...props}
      className={cn('spark-structured-list-header-cell', className)}
    />
  )
}

function Body({ className, ...props }: BlockProps) {
  return (
    <div
      data-structured-list="body"
      {...props}
      className={cn('spark-structured-list-body', className)}
    />
  )
}

function Row({ className, ...props }: BlockProps) {
  return (
    <div
      role="listitem"
      data-structured-list="row"
      data-tabular="row"
      {...props}
      className={cn('spark-structured-list-row', className)}
    />
  )
}

export type StructuredListCellProps = BlockProps & { column: string }
function Cell({ column, children, className, style, ...props }: StructuredListCellProps) {
  const { label, hideStackedLabel, position } = resolveColumn(useContext(ColumnContext), column)
  return (
    <div
      data-structured-list="cell"
      data-tabular="cell"
      {...props}
      className={cn('spark-structured-list-cell', className)}
      style={{ '--s-structured-list--position': position, ...style } as CSSProperties}
    >
      <span
        data-structured-list="label"
        data-hide-stacked={hideStackedLabel ? '' : undefined}
        className="spark-visually-hidden"
      >
        {label}
      </span>
      {children}
    </div>
  )
}

export interface StructuredListProps extends RootProps {
  /** Suppress the wide header. Each field still carries its own label. */
  showHeader?: boolean
  parts?: {
    root?: Omit<BlockProps, 'children'>
    header?: Omit<BlockProps, 'children'>
    headerCell?: Omit<BlockProps, 'children'>
    body?: Omit<BlockProps, 'children'>
  }
}

/** Compose rows in column order. The same content stacks in narrow containers. */
export const StructuredList = Object.assign(
  function StructuredList({
    columns,
    children,
    showHeader = true,
    parts = {},
    className,
    ...props
  }: StructuredListProps) {
    return (
      <Root
        {...props}
        {...parts.root}
        columns={columns}
        className={cn(className, parts.root?.className)}
      >
        {showHeader && (
          <Header {...parts.header}>
            {columns.map(({ key, label }) => (
              <HeaderCell key={key} {...parts.headerCell}>
                {label}
              </HeaderCell>
            ))}
          </Header>
        )}
        <Body {...parts.body}>{children}</Body>
      </Root>
    )
  },
  { Root, Header, HeaderCell, Body, Row, Cell },
)
