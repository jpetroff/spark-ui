import './styles.css'

import type { ComponentProps, Snippet } from 'svelte'
import { Steps as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/steps-composition.svelte'
export * from './svelte/ark/index.ts'

/** Editable assembled Steps. Subcomponents remain available as Steps.Root, etc. */
export interface StepsProps {
  /** Steps in order: trigger title, optional description and panel content. */
  items: { title: string; description?: string; content: Snippet }[]
  /** Shown after the last step is completed. */
  completed?: Snippet
  /** Label of the Back Button (variant="outline"). */
  prevLabel?: Snippet
  /** Label of the Next Button (variant="default"). */
  nextLabel?: Snippet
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
 * Editable markup lives in ./svelte/steps-composition.svelte.
 * Content props are snippets; pass primitive state and callbacks through parts.root.
 * Use the compound API for bind:ref and individual primitive bindings.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/steps
 * @example
 * <Steps items={[{ title: "Account", content: account }]} />
 */
export const Steps = Object.assign(AssembledComponent, ComponentParts)
