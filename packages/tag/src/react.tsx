import './styles.css'
import { forwardRef, type ComponentProps, type ReactNode } from 'react'
import { cn } from '@spark/utils/spark-utils.ts'

const Root = forwardRef<HTMLDivElement, ComponentProps<'div'>>(function TagRoot(
  { className, ...props },
  ref,
) {
  return <div data-tag="root" {...props} className={cn('spark-tag', className)} ref={ref} />
})

const Text = forwardRef<HTMLSpanElement, ComponentProps<'span'>>(function TagText(
  { className, ...props },
  ref,
) {
  return <span data-tag="text" {...props} className={cn('spark-tag-text', className)} ref={ref} />
})

export interface TagProps extends ComponentProps<'div'> {
  /** Optional trailing control. The caller owns its behavior and accessible name. */
  action?: ReactNode
  parts?: {
    root?: Omit<ComponentProps<typeof Root>, 'children'>
    text?: Omit<ComponentProps<typeof Text>, 'children'>
  }
}

/** A short label with an optional action. */
export const Tag = Object.assign(
  function Tag({ children, action, parts, className, ...props }: TagProps) {
    return (
      <Root {...props} {...parts?.root} className={cn(className, parts?.root?.className)}>
        <Text {...parts?.text}>{children}</Text>
        {action}
      </Root>
    )
  },
  { Root, Text },
)
