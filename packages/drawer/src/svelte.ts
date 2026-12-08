import './styles.css'
import type { ComponentProps } from 'svelte'
import { Drawer as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/drawer-composition.svelte'
export * from './svelte/ark/index.ts'

export type DrawerProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly; customize its markup in ./svelte/drawer-composition.svelte. */
export const Drawer = Object.assign(AssembledComponent, ComponentParts)
