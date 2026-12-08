'use client'

import './styles.css'

import type { ComponentProps, ReactNode } from 'react'
import { Slider as ComponentParts } from './react/ark/index.ts'
export * from './react/ark/index.ts'

/** Editable assembled Slider. Subcomponents remain available as Slider.Root, etc. */
export interface SliderProps {
  /** Visible label. */
  label: ReactNode
  /** Number of thumbs; 2 makes a range. Match the length of parts.root.defaultValue. */
  thumbs?: number
  /** Values that get a tick mark and a text label under the track. */
  marks?: { value: number; label?: string }[]
  /** Shows the formatted value beside the label. */
  showValue?: boolean
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** value/defaultValue (arrays), min, max, step, minStepsBetweenThumbs, orientation, onValueChange and name. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children'>
    /** Label props. */
    label?: Omit<ComponentProps<typeof ComponentParts.Label>, 'children'>
    /** Formatted value props. */
    valueText?: Omit<ComponentProps<typeof ComponentParts.ValueText>, 'children'>
    /** Pointer area around the track. */
    control?: Omit<ComponentProps<typeof ComponentParts.Control>, 'children'>
    /** Track props. */
    track?: Omit<ComponentProps<typeof ComponentParts.Track>, 'children'>
    /** Filled range props. */
    range?: Omit<ComponentProps<typeof ComponentParts.Range>, 'children'>
    /** Props shared by thumbs; each index comes from thumbs. */
    thumb?: Omit<ComponentProps<typeof ComponentParts.Thumb>, 'children' | 'index'>
    /** Tick row props. */
    markerGroup?: Omit<ComponentProps<typeof ComponentParts.MarkerGroup>, 'children'>
    /** Props shared by ticks; each value comes from marks. */
    marker?: Omit<ComponentProps<typeof ComponentParts.Marker>, 'children' | 'value'>
  }
}

/**
 * Customize this assembly and its documented parts for your application.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/slider
 * @example
 * <Slider label="Volume" parts={{ root: { defaultValue: [40] } }} />
 * <Slider label="Price" thumbs={2} parts={{ root: { defaultValue: [20, 80] } }} />
 */
export const Slider = Object.assign(function Slider({
  label,
  thumbs = 1,
  marks,
  showValue = true,
  parts = {},
}: SliderProps) {
  return (
    <ComponentParts.Root {...parts.root}>
      <div data-scope="slider" data-part="header">
        <ComponentParts.Label {...parts.label}>{label}</ComponentParts.Label>
        {showValue && <ComponentParts.ValueText {...parts.valueText} />}
      </div>
      <ComponentParts.Control {...parts.control}>
        <ComponentParts.Track {...parts.track}>
          <ComponentParts.Range {...parts.range} />
        </ComponentParts.Track>
        {Array.from({ length: thumbs }, (_, index) => (
          <ComponentParts.Thumb {...parts.thumb} key={index} index={index}>
            <ComponentParts.HiddenInput />
          </ComponentParts.Thumb>
        ))}
      </ComponentParts.Control>
      {marks != null && marks.length > 0 && (
        <ComponentParts.MarkerGroup {...parts.markerGroup}>
          {marks.map((mark) => (
            <ComponentParts.Marker {...parts.marker} key={mark.value} value={mark.value}>
              {mark.label ?? mark.value}
            </ComponentParts.Marker>
          ))}
        </ComponentParts.MarkerGroup>
      )}
    </ComponentParts.Root>
  )
}, ComponentParts)
