'use client'

import './styles.css'

import type { ComponentProps, ReactNode } from 'react'
import { cn } from '@spark/utils/spark-utils.ts'
import { shimmerFor, type ButtonShimmer } from './common/variants.ts'
import {
  Button as ButtonPrimitive,
  ButtonIcon,
  ButtonLabel,
  ButtonShortcut,
} from './react/button.tsx'
export type { ButtonProps as ButtonRootProps } from './react/button.tsx'
export type { ButtonShimmer } from './common/variants.ts'

/**
 * Editable assembled Button component. Customize its markup and props for your application.
 * Button.Root and the other subcomponents remain available for custom compositions.
 * Add application classes through `parts` (className in React, class in Svelte).
 * Tailwind users can put utility strings in those same class props after configuring
 * Tailwind in their application; this component does not require it.
 * For ordinary CSS, target the stable .spark-* selectors or install the Spark theme.
 */
export interface ButtonProps extends Omit<ComponentProps<typeof ButtonPrimitive>, 'children'> {
  /** Button label. Leave it out with `icon` for a square icon-only button. */
  children?: ReactNode
  /**
   * Leading icon, rendered in Button.Icon. Icon-only buttons need parts.button['aria-label'].
   * Spacing follows the same density tokens as Menu and Select rows, so a Button beside them
   * lines up at every density.
   */
  icon?: ReactNode
  /** Trailing icon, rendered in Button.Icon trailing after the label and shortcut. */
  endIcon?: ReactNode
  /** Keyboard shortcut chip after the label, such as "⌘E". */
  shortcut?: ReactNode
  /**
   * What a `loading` button shows while it waits: a band sweeping through the label (`text`,
   * default), across the fill (`background`), both in step, or nothing beyond the wait cursor
   * (`none`). An icon-only button has no label, so `text` sweeps its fill instead.
   */
  shimmer?: ButtonShimmer
  /**
   * Props for the nested primitives. Add or remove entries with the markup. Native button props,
   * variant and size can also go on Button itself; they reach Button.Root first and
   * parts.button is applied after them.
   */
  parts?: {
    /** Native button events, ref, disabled, type, variant and size. */
    button?: Omit<ComponentProps<typeof ButtonPrimitive>, 'children'>
    /** Leading icon slot. */
    icon?: Omit<ComponentProps<typeof ButtonIcon>, 'children'>
    /** Label text. */
    label?: Omit<ComponentProps<typeof ButtonLabel>, 'children'>
    /** Shortcut chip. */
    shortcut?: Omit<ComponentProps<typeof ButtonShortcut>, 'children'>
    /** Trailing icon slot. */
    endIcon?: Omit<ComponentProps<typeof ButtonIcon>, 'children'>
  }
}

const present = (node: ReactNode) => node != null && node !== false && node !== ''

type RootProps = Omit<ComponentProps<typeof ButtonPrimitive>, 'children'>

/**
 * Props given to Button itself, then parts.button. Event handlers of both run and classes add
 * up, so a trigger that renders Button through asChild keeps its own handlers and attributes.
 */
function rootProps(own: RootProps, part: RootProps = {}): RootProps {
  const merged: Record<string, unknown> = { ...own, ...part }
  for (const key of Object.keys(part)) {
    const a = (own as Record<string, unknown>)[key]
    const b = (part as Record<string, unknown>)[key]
    if (/^on[A-Z]/.test(key) && typeof a === 'function' && typeof b === 'function') {
      merged[key] = (...args: unknown[]) => {
        a(...args)
        b(...args)
      }
    }
  }
  if (own.className && part.className) merged.className = `${own.className} ${part.className}`
  return merged as RootProps
}

/**
 * Assembled component with attached subcomponents. Customize it freely.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/button
 * @example
 * <Button variant="outline">Save</Button>
 * <Button icon={<PlusIcon />}>Add</Button>
 * <Menu trigger={<Button variant="outline">Actions</Button>} items={items} />
 * <Button icon={<TrashIcon />} parts={{ button: { "aria-label": "Delete" } }} />
 * <Button loading={saving} onClick={save}>Save</Button>
 * <Button loading shimmer="both">Publishing</Button>
 * <Button.Root variant="outline">
 *   <Button.Icon><DownloadIcon /></Button.Icon>
 *   <Button.Label>Export</Button.Label>
 *   <Button.Shortcut>⌘E</Button.Shortcut>
 * </Button.Root>
 */
export const Button = Object.assign(
  function Button({
    children,
    icon,
    endIcon,
    shortcut,
    shimmer = 'text',
    parts = {},
    ...props
  }: ButtonProps) {
    const hasLabel = present(children)
    const hasShortcut = present(shortcut)
    const iconOnly = !hasLabel && !hasShortcut && (present(icon) || present(endIcon))
    const root = rootProps(props, parts.button)
    const shimmers = shimmerFor(shimmer, !!root.loading, hasLabel)
    return (
      <ButtonPrimitive
        data-icon-only={iconOnly ? '' : undefined}
        {...root}
        className={cn(root.className, shimmers.root)}
      >
        {present(icon) && <ButtonIcon {...parts.icon}>{icon}</ButtonIcon>}
        {hasLabel && (
          <ButtonLabel {...parts.label} className={cn(parts.label?.className, shimmers.label)}>
            {children}
          </ButtonLabel>
        )}
        {hasShortcut && <ButtonShortcut {...parts.shortcut}>{shortcut}</ButtonShortcut>}
        {present(endIcon) && (
          <ButtonIcon trailing {...parts.endIcon}>
            {endIcon}
          </ButtonIcon>
        )}
      </ButtonPrimitive>
    )
  },
  { Root: ButtonPrimitive, Icon: ButtonIcon, Label: ButtonLabel, Shortcut: ButtonShortcut },
)
