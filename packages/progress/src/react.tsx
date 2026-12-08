'use client'

import './styles.css'

import type { ComponentProps, ReactNode } from 'react'
import { Progress as ComponentParts } from './react/ark/index.ts'
export * from './react/ark/index.ts'

/** Editable assembled Progress. Subcomponents remain available as Progress.Root, etc. */
export interface ProgressProps {
  /** Visible label naming what is in progress. */
  label: ReactNode
  /** Bar or ring. */
  type?: 'linear' | 'circular'
  /** Shows the formatted value, such as "40%". */
  showValue?: boolean
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** value/defaultValue (null is indeterminate), min, max, orientation and formatOptions. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children'>
    /** Label props. */
    label?: Omit<ComponentProps<typeof ComponentParts.Label>, 'children'>
    /** Formatted value props. */
    valueText?: Omit<ComponentProps<typeof ComponentParts.ValueText>, 'children'>
    /** Linear track props. */
    track?: Omit<ComponentProps<typeof ComponentParts.Track>, 'children'>
    /** Linear filled range props. */
    range?: Omit<ComponentProps<typeof ComponentParts.Range>, 'children'>
    /** Circular SVG props. */
    circle?: Omit<ComponentProps<typeof ComponentParts.Circle>, 'children'>
    /** Circular track props. */
    circleTrack?: Omit<ComponentProps<typeof ComponentParts.CircleTrack>, 'children'>
    /** Circular filled range props. */
    circleRange?: Omit<ComponentProps<typeof ComponentParts.CircleRange>, 'children'>
  }
}

/**
 * Customize this assembly and its documented parts for your application.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/progress
 * @example
 * <Progress label="Uploading" parts={{ root: { defaultValue: 40 } }} />
 * <Progress label="Storage" type="circular" parts={{ root: { defaultValue: 72 } }} />
 */
export const Progress = Object.assign(function Progress({
  label,
  type = 'linear',
  showValue = true,
  parts = {},
}: ProgressProps) {
  return (
    <ComponentParts.Root {...parts.root} data-type={type}>
      <ComponentParts.Label {...parts.label}>{label}</ComponentParts.Label>
      {type === 'circular' ? (
        <div data-scope="progress" data-part="circle-container">
          <ComponentParts.Circle {...parts.circle}>
            <ComponentParts.CircleTrack {...parts.circleTrack} />
            <ComponentParts.CircleRange {...parts.circleRange} />
          </ComponentParts.Circle>
          {showValue && <ComponentParts.ValueText {...parts.valueText} />}
        </div>
      ) : (
        <>
          <ComponentParts.Track {...parts.track}>
            <ComponentParts.Range {...parts.range} />
          </ComponentParts.Track>
          {showValue && <ComponentParts.ValueText {...parts.valueText} />}
        </>
      )}
    </ComponentParts.Root>
  )
}, ComponentParts)
