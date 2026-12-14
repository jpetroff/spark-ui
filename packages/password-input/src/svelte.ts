import './styles.css'

import type { ComponentProps, Snippet } from 'svelte'
import { PasswordInput as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/password-input-composition.svelte'
export * from './svelte/ark/index.ts'

/** Editable assembled PasswordInput. Subcomponents remain available as PasswordInput.Root, etc. */
export interface PasswordInputProps {
  /** Visible label. */
  label: Snippet
  /** Accessible name of the visibility button. */
  showLabel?: string
  /** Icon while the password is visible. Defaults to the Tabler `eye` icon. */
  icon?: Snippet
  /** Icon while the password is hidden. Defaults to the Tabler `eye-off` icon. */
  hiddenIcon?: Snippet
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** visible/defaultVisible, onVisibilityChange, disabled, invalid, readOnly and autoComplete. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children'>
    /** Label props. */
    label?: Omit<ComponentProps<typeof ComponentParts.Label>, 'children'>
    /** Box around the input and button. */
    control?: Omit<ComponentProps<typeof ComponentParts.Control>, 'children'>
    /** Password input props, such as name and placeholder. */
    input?: Omit<ComponentProps<typeof ComponentParts.Input>, 'children'>
    /** Visibility button props. */
    visibilityTrigger?: Omit<ComponentProps<typeof ComponentParts.VisibilityTrigger>, 'children'>
    /** Icon swap props. */
    indicator?: Omit<ComponentProps<typeof ComponentParts.Indicator>, 'children' | 'fallback'>
  }
}

/**
 * Editable markup lives in ./svelte/password-input-composition.svelte.
 * Content props are snippets; pass primitive state and callbacks through parts.root.
 * Use the compound API for bind:ref and individual primitive bindings.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/password-input
 * @example
 * <PasswordInput parts={{ input: { name: "password" } }}>{#snippet label()}Password{/snippet}</PasswordInput>
 */
export const PasswordInput = Object.assign(AssembledComponent, ComponentParts)
