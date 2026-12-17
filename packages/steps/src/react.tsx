'use client'

import './styles.css'

import type { ComponentProps, ReactNode } from 'react'
import { Steps as ComponentParts } from './react/ark/index.ts'
import { Button } from '@spark/button/react.tsx'
export * from './react/ark/index.ts'

/** Editable assembled Steps. Subcomponents remain available as Steps.Root, etc. */
export interface StepsProps {
  /** Steps in order: trigger title, optional description and panel content. */
  items: { title: string; description?: string; content: ReactNode }[]
  /** Shown after the last step is completed. */
  completed?: ReactNode
  /** Label of the Back Button (variant="outline"). */
  prevLabel?: ReactNode
  /** Label of the Next Button (variant="default"). */
  nextLabel?: ReactNode
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** step/defaultStep, onStepChange, onStepComplete, linear and orientation. The count comes from items. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children' | 'count'>
    /** Step list props. */
    list?: Omit<ComponentProps<typeof ComponentParts.List>, 'children'>
    /** Props shared by list items. */
    item?: Omit<ComponentProps<typeof ComponentParts.Item>, 'children' | 'index'>
    /** Props shared by step buttons. */
    trigger?: Omit<ComponentProps<typeof ComponentParts.Trigger>, 'children'>
    /** Props shared by the numbered markers. */
    indicator?: Omit<ComponentProps<typeof ComponentParts.Indicator>, 'children'>
    /** Props shared by connectors between steps. */
    separator?: Omit<ComponentProps<typeof ComponentParts.Separator>, 'children'>
    /** Props shared by step panels. */
    content?: Omit<ComponentProps<typeof ComponentParts.Content>, 'children' | 'index'>
    /** Completion panel props. */
    completedContent?: Omit<ComponentProps<typeof ComponentParts.CompletedContent>, 'children'>
    /** Back trigger props, merged into its Button. */
    prevTrigger?: Omit<ComponentProps<typeof ComponentParts.PrevTrigger>, 'children' | 'asChild'>
    /** Next trigger props, merged into its Button. */
    nextTrigger?: Omit<ComponentProps<typeof ComponentParts.NextTrigger>, 'children' | 'asChild'>
  }
}

/**
 * Customize this assembly and its documented parts for your application.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/steps
 * @example
 * <Steps items={[{ title: "Account", content: "Account details" }, { title: "Billing", content: "Payment method" }]} completed="All set." />
 */
export const Steps = Object.assign(function Steps({
  items,
  completed,
  prevLabel = 'Back',
  nextLabel = 'Next',
  parts = {},
}: StepsProps) {
  return (
    <ComponentParts.Root {...parts.root} count={items.length}>
      <ComponentParts.List {...parts.list}>
        {items.map((item, index) => (
          <ComponentParts.Item {...parts.item} key={index} index={index}>
            <ComponentParts.Trigger {...parts.trigger}>
              <ComponentParts.Indicator {...parts.indicator}>{index + 1}</ComponentParts.Indicator>
              <span data-slot="label">
                <span data-slot="title">{item.title}</span>
                {item.description != null && (
                  <span data-slot="description">{item.description}</span>
                )}
              </span>
            </ComponentParts.Trigger>
            {index < items.length - 1 && <ComponentParts.Separator {...parts.separator} />}
          </ComponentParts.Item>
        ))}
      </ComponentParts.List>
      {items.map((item, index) => (
        <ComponentParts.Content {...parts.content} key={index} index={index}>
          {item.content}
        </ComponentParts.Content>
      ))}
      {completed != null && (
        <ComponentParts.CompletedContent {...parts.completedContent}>
          {completed}
        </ComponentParts.CompletedContent>
      )}
      <div data-scope="steps" data-part="actions">
        <ComponentParts.PrevTrigger {...parts.prevTrigger} asChild>
          <Button variant="outline">{prevLabel}</Button>
        </ComponentParts.PrevTrigger>
        <ComponentParts.NextTrigger {...parts.nextTrigger} asChild>
          <Button>{nextLabel}</Button>
        </ComponentParts.NextTrigger>
      </div>
    </ComponentParts.Root>
  )
}, ComponentParts)
