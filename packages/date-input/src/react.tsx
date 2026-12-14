'use client'

import './styles.css'

import type { ComponentProps } from 'react'
import { DateInput as ComponentParts } from './react/ark/index.ts'
export * from './react/ark/index.ts'

/** Editable assembled DateInput. Subcomponents remain available as DateInput.Root, etc. */
export interface DateInputProps {
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** value/defaultValue (DateValue), granularity, min, max, locale, onValueChange, disabled and name. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children'>
    /** Box around the segments. */
    control?: Omit<ComponentProps<typeof ComponentParts.Control>, 'children'>
    /** Segment row props. */
    segmentGroup?: Omit<ComponentProps<typeof ComponentParts.SegmentGroup>, 'children'>
    /** Props shared by the day, month, year and literal segments. */
    segment?: Omit<ComponentProps<typeof ComponentParts.Segment>, 'children' | 'segment'>
    /** Native input; preserve for forms. */
    hiddenInput?: Omit<ComponentProps<typeof ComponentParts.HiddenInput>, 'children'>
  }
}

/**
 * Customize this assembly and its documented parts for your application.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/date-input
 * @example
 * <Field label="Birth date"><DateInput parts={{ root: { name: "birthday" } }} /></Field>
 */
export const DateInput = Object.assign(function DateInput({ parts = {} }: DateInputProps) {
  return (
    <ComponentParts.Root {...parts.root}>
      <ComponentParts.Control {...parts.control}>
        <ComponentParts.SegmentGroup {...parts.segmentGroup}>
          <ComponentParts.SegmentContext>
            {(segment) => <ComponentParts.Segment {...parts.segment} segment={segment} />}
          </ComponentParts.SegmentContext>
        </ComponentParts.SegmentGroup>
      </ComponentParts.Control>
      <ComponentParts.HiddenInput {...parts.hiddenInput} />
    </ComponentParts.Root>
  )
}, ComponentParts)
