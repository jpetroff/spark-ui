import './styles.css'
import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ComponentProps,
  type ReactNode,
} from 'react'
import { cn } from '@spark/utils/spark-utils.ts'

const Container = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<'div'>>(
  function TableContainer({ className, ...props }, ref) {
    return (
      <div
        data-table="container"
        {...props}
        className={cn('spark-table-container', className)}
        ref={ref}
      />
    )
  },
)

const Root = forwardRef<HTMLTableElement, ComponentPropsWithoutRef<'table'>>(function TableRoot(
  { className, ...props },
  ref,
) {
  return <table data-table="root" {...props} className={cn('spark-table', className)} ref={ref} />
})

const Caption = forwardRef<HTMLTableCaptionElement, ComponentPropsWithoutRef<'caption'>>(
  function TableCaption({ className, ...props }, ref) {
    return (
      <caption
        data-table="caption"
        data-tabular="heading"
        {...props}
        className={cn('spark-table-caption', className)}
        ref={ref}
      />
    )
  },
)

const Header = forwardRef<HTMLTableSectionElement, ComponentPropsWithoutRef<'thead'>>(
  function TableHeader({ className, ...props }, ref) {
    return (
      <thead
        data-table="header"
        data-tabular="header"
        {...props}
        className={cn('spark-table-header', className)}
        ref={ref}
      />
    )
  },
)

const Body = forwardRef<HTMLTableSectionElement, ComponentPropsWithoutRef<'tbody'>>(
  function TableBody({ className, ...props }, ref) {
    return (
      <tbody data-table="body" {...props} className={cn('spark-table-body', className)} ref={ref} />
    )
  },
)

const Footer = forwardRef<HTMLTableSectionElement, ComponentPropsWithoutRef<'tfoot'>>(
  function TableFooter({ className, ...props }, ref) {
    return (
      <tfoot
        data-table="footer"
        {...props}
        className={cn('spark-table-footer', className)}
        ref={ref}
      />
    )
  },
)

const Row = forwardRef<HTMLTableRowElement, ComponentPropsWithoutRef<'tr'>>(function TableRow(
  { className, ...props },
  ref,
) {
  return (
    <tr
      data-table="row"
      data-tabular="row"
      {...props}
      className={cn('spark-table-row', className)}
      ref={ref}
    />
  )
})

const HeaderCell = forwardRef<HTMLTableCellElement, ComponentPropsWithoutRef<'th'>>(
  function TableHeaderCell({ className, ...props }, ref) {
    return (
      <th
        data-table="header-cell"
        data-tabular="heading"
        scope="col"
        {...props}
        className={cn('spark-table-header-cell', className)}
        ref={ref}
      />
    )
  },
)

const Cell = forwardRef<HTMLTableCellElement, ComponentPropsWithoutRef<'td'>>(function TableCell(
  { className, ...props },
  ref,
) {
  return (
    <td
      data-table="cell"
      data-tabular="cell"
      {...props}
      className={cn('spark-table-cell', className)}
      ref={ref}
    />
  )
})

export interface TableProps extends ComponentPropsWithoutRef<'table'> {
  /** A visible, accessible name above the table. */
  caption?: ReactNode
  /** Native element overrides. Other table attributes go directly on Table. */
  parts?: {
    container?: Omit<ComponentProps<typeof Container>, 'children'>
    root?: Omit<ComponentProps<typeof Root>, 'children'>
    caption?: Omit<ComponentProps<typeof Caption>, 'children'>
  }
}

/** A native table with an optional caption and a local horizontal scrollbar. */
export const Table = Object.assign(
  forwardRef<HTMLTableElement, TableProps>(function Table(
    { caption, children, parts = {}, className, ...props },
    ref,
  ) {
    return (
      <Container {...parts.container}>
        <Root {...props} ref={ref} {...parts.root} className={cn(className, parts.root?.className)}>
          {caption != null && <Caption {...parts.caption}>{caption}</Caption>}
          {children}
        </Root>
      </Container>
    )
  }),
  { Container, Root, Caption, Header, Body, Footer, Row, HeaderCell, Cell },
)
