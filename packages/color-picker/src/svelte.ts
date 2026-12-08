import './styles.css'

import type { ComponentProps, Snippet } from 'svelte'
import { ColorPicker as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/color-picker-composition.svelte'
export * from './svelte/ark/index.ts'

/** Editable assembled ColorPicker. Subcomponents remain available as ColorPicker.Root, etc. */
export interface ColorPickerProps {
  /** Visible label; it also names the swatch button that opens the panel. */
  label: Snippet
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
 * Editable markup lives in ./svelte/color-picker-composition.svelte.
 * Content props are snippets; pass primitive state and callbacks through parts.root.
 * Use the compound API for bind:ref and individual primitive bindings.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/color-picker
 * @example
 * <ColorPicker parts={{ root: { defaultValue: parseColor("#2563eb") } }}>{#snippet label()}Brand color{/snippet}</ColorPicker>
 */
export const ColorPicker = Object.assign(AssembledComponent, ComponentParts)
