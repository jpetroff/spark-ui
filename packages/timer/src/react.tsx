'use client'

import './styles.css'

import type { ComponentProps } from 'react'
import { Fragment } from 'react'
import { Timer as ComponentParts } from './react/ark/index.ts'
export * from './react/ark/index.ts'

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
 * Customize this assembly and its documented parts for your application.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/timer
 * @example
 * <Timer label="Break" parts={{ root: { countdown: true, startMs: 5 * 60 * 1000 } }} />
 */
export const Timer = Object.assign(function Timer({
  label,
  units = ['hours', 'minutes', 'seconds'],
  actions = defaultTimerActions,
  parts = {},
}: TimerProps) {
  return (
    <ComponentParts.Root {...parts.root}>
      <ComponentParts.Area role="timer" aria-label={label} {...parts.area}>
        {units.map((unit, index) => (
          <Fragment key={unit}>
            {index > 0 && (
              <ComponentParts.Separator {...parts.separator}>:</ComponentParts.Separator>
            )}
            <ComponentParts.Item {...parts.item} type={unit} />
          </Fragment>
        ))}
      </ComponentParts.Area>
      <ComponentParts.Control {...parts.control}>
        {actions.map((item) => (
          <ComponentParts.ActionTrigger
            {...parts.actionTrigger}
            key={item.action}
            action={item.action}
          >
            {item.label}
          </ComponentParts.ActionTrigger>
        ))}
      </ComponentParts.Control>
    </ComponentParts.Root>
  )
}, ComponentParts)
