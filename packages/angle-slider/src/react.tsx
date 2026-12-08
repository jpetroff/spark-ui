'use client'

import './styles.css'

import type { ComponentProps, ReactNode } from 'react'
import { AngleSlider as ComponentParts } from './react/ark/index.ts'
export * from './react/ark/index.ts'

/** Editable assembled AngleSlider. Subcomponents remain available as AngleSlider.Root, etc. */
export interface AngleSliderProps {
  /** Visible label. */
  label: ReactNode
  /** Angles, in degrees, that get a tick on the dial. */
  marks?: number[]
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** value/defaultValue (degrees), step, onValueChange, onValueChangeEnd, disabled, readOnly and name. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children'>
    /** Label props. */
    label?: Omit<ComponentProps<typeof ComponentParts.Label>, 'children'>
    /** Dial props. */
    control?: Omit<ComponentProps<typeof ComponentParts.Control>, 'children'>
    /** Needle props. */
    thumb?: Omit<ComponentProps<typeof ComponentParts.Thumb>, 'children'>
    /** Tick ring props. */
    markerGroup?: Omit<ComponentProps<typeof ComponentParts.MarkerGroup>, 'children'>
    /** Props shared by ticks; each value comes from marks. */
    marker?: Omit<ComponentProps<typeof ComponentParts.Marker>, 'children' | 'value'>
    /** Formatted value props. */
    valueText?: Omit<ComponentProps<typeof ComponentParts.ValueText>, 'children'>
  }
}

/**
 * Customize this assembly and its documented parts for your application.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/angle-slider
 * @example
 * <AngleSlider label="Rotation" parts={{ root: { defaultValue: 90 } }} />
 */
export const AngleSlider = Object.assign(function AngleSlider({
  label,
  marks = [0, 45, 90, 135, 180, 225, 270, 315],
  parts = {},
}: AngleSliderProps) {
  return (
    <ComponentParts.Root {...parts.root}>
      <ComponentParts.Label {...parts.label}>{label}</ComponentParts.Label>
      <ComponentParts.Control {...parts.control}>
        <ComponentParts.MarkerGroup {...parts.markerGroup}>
          {marks.map((value) => (
            <ComponentParts.Marker {...parts.marker} key={value} value={value} />
          ))}
        </ComponentParts.MarkerGroup>
        <ComponentParts.Thumb {...parts.thumb} />
      </ComponentParts.Control>
      <ComponentParts.ValueText {...parts.valueText} />
      <ComponentParts.HiddenInput />
    </ComponentParts.Root>
  )
}, ComponentParts)
