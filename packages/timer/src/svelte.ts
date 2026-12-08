import './styles.css'

import type { ComponentProps } from 'svelte'
import { Timer as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/timer-composition.svelte'
export * from './svelte/ark/index.ts'

/** Time units the display can show. */
export type TimerUnit = 'days' | 'hours' | 'minutes' | 'seconds' | 'milliseconds'
/** Actions a timer button can send. */
export type TimerAction = 'start' | 'pause' | 'resume' | 'reset' | 'restart'
/** Default buttons; each shows only while its action is available. */
export const defaultTimerActions: { action: TimerAction; label: string }[] = [
  { action: 'start', label: 'Start' },
  { action: 'pause', label: 'Pause' },
  { action: 'resume', label: 'Resume' },
  { action: 'reset', label: 'Reset' },
]

/** Editable assembled Timer. Subcomponents remain available as Timer.Root, etc. */
export interface TimerProps {
  /** Accessible name of the time display. */
  label: string
  /** Units shown, in order, separated by colons. */
  units?: TimerUnit[]
  /** Buttons, in order. Each only shows when its action is available. */
  actions?: { action: TimerAction; label: string }[]
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** countdown, startMs, targetMs, autoStart, interval, onTick and onComplete. */
    root?: Omit<ComponentProps<typeof ComponentParts.Root>, 'children'>
    /** Time display props. */
    area?: Omit<ComponentProps<typeof ComponentParts.Area>, 'children'>
    /** Props shared by the unit values. */
    item?: Omit<ComponentProps<typeof ComponentParts.Item>, 'children' | 'type'>
    /** Props shared by the colons. */
    separator?: Omit<ComponentProps<typeof ComponentParts.Separator>, 'children'>
    /** Button row props. */
    control?: Omit<ComponentProps<typeof ComponentParts.Control>, 'children'>
    /** Props shared by the buttons. */
    actionTrigger?: Omit<ComponentProps<typeof ComponentParts.ActionTrigger>, 'children' | 'action'>
  }
}

/**
 * Editable markup lives in ./svelte/timer-composition.svelte.
 * Content props are snippets; pass primitive state and callbacks through parts.root.
 * Use the compound API for bind:ref and individual primitive bindings.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/timer
 * @example
 * <Timer label="Break" parts={{ root: { countdown: true, startMs: 300000 } }} />
 */
export const Timer = Object.assign(AssembledComponent, ComponentParts)
