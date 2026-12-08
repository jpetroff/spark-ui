'use client'

import './styles.css'

import type { ComponentProps, ReactNode } from 'react'
import { ColorPicker as ComponentParts } from './react/ark/index.ts'
export * from './react/ark/index.ts'

/** Editable assembled ColorPicker. Subcomponents remain available as ColorPicker.Root, etc. */
export interface ColorPickerProps {
  /** Visible label; it also names the swatch button that opens the panel. */
  label: ReactNode
  /** Preset colors, as CSS color strings, shown under the sliders. */
  swatches?: string[]
  /** Adds the opacity slider and input. */
  showAlpha?: boolean
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** value/defaultValue (parseColor), format, onValueChange, open/defaultOpen, inline, disabled and name. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children'>
    /** Label props. */
    label?: Omit<ComponentProps<typeof ComponentParts.Label>, 'children'>
    /** Row with the inputs and the trigger. */
    control?: Omit<ComponentProps<typeof ComponentParts.Control>, 'children'>
    /** Props shared by the hex and alpha inputs. */
    channelInput?: Omit<ComponentProps<typeof ComponentParts.ChannelInput>, 'children' | 'channel'>
    /** Swatch button props. */
    trigger?: Omit<ComponentProps<typeof ComponentParts.Trigger>, 'children'>
    /** Positioning wrapper props; preserve functional positioning rules. */
    positioner?: Omit<ComponentProps<typeof ComponentParts.Positioner>, 'children'>
    /** Panel props. */
    content?: Omit<ComponentProps<typeof ComponentParts.Content>, 'children'>
    /** Saturation and lightness area props. */
    area?: Omit<ComponentProps<typeof ComponentParts.Area>, 'children'>
    /** Props shared by the hue and alpha sliders. */
    channelSlider?: Omit<
      ComponentProps<typeof ComponentParts.ChannelSlider>,
      'children' | 'channel'
    >
    /** Preset row props. */
    swatchGroup?: Omit<ComponentProps<typeof ComponentParts.SwatchGroup>, 'children'>
    /** Props shared by preset buttons. */
    swatchTrigger?: Omit<ComponentProps<typeof ComponentParts.SwatchTrigger>, 'children' | 'value'>
  }
}

/**
 * Customize this assembly and its documented parts for your application.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/color-picker
 * @example
 * <ColorPicker label="Brand color" swatches={["#e11d48", "#2563eb"]} parts={{ root: { defaultValue: parseColor("#2563eb") } }} />
 */
export const ColorPicker = Object.assign(function ColorPicker({
  label,
  swatches,
  showAlpha = true,
  parts = {},
}: ColorPickerProps) {
  return (
    <ComponentParts.Root {...parts.root}>
      <ComponentParts.Label {...parts.label}>{label}</ComponentParts.Label>
      <ComponentParts.Control {...parts.control}>
        <ComponentParts.ChannelInput {...parts.channelInput} channel="hex" />
        {showAlpha && <ComponentParts.ChannelInput {...parts.channelInput} channel="alpha" />}
        <ComponentParts.Trigger {...parts.trigger}>
          <ComponentParts.TransparencyGrid />
          <ComponentParts.ValueSwatch />
        </ComponentParts.Trigger>
      </ComponentParts.Control>
      <ComponentParts.Positioner {...parts.positioner}>
        <ComponentParts.Content {...parts.content}>
          <ComponentParts.Area {...parts.area}>
            <ComponentParts.AreaBackground />
            <ComponentParts.AreaThumb />
          </ComponentParts.Area>
          <ComponentParts.ChannelSlider {...parts.channelSlider} channel="hue">
            <ComponentParts.ChannelSliderTrack />
            <ComponentParts.ChannelSliderThumb />
          </ComponentParts.ChannelSlider>
          {showAlpha && (
            <ComponentParts.ChannelSlider {...parts.channelSlider} channel="alpha">
              <ComponentParts.TransparencyGrid />
              <ComponentParts.ChannelSliderTrack />
              <ComponentParts.ChannelSliderThumb />
            </ComponentParts.ChannelSlider>
          )}
          {swatches != null && swatches.length > 0 && (
            <ComponentParts.SwatchGroup {...parts.swatchGroup}>
              {swatches.map((color) => (
                <ComponentParts.SwatchTrigger {...parts.swatchTrigger} key={color} value={color}>
                  <ComponentParts.Swatch value={color} />
                </ComponentParts.SwatchTrigger>
              ))}
            </ComponentParts.SwatchGroup>
          )}
        </ComponentParts.Content>
      </ComponentParts.Positioner>
      <ComponentParts.HiddenInput />
    </ComponentParts.Root>
  )
}, ComponentParts)
