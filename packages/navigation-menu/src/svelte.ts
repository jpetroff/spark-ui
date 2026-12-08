import './styles.css'
import type { ComponentProps } from 'svelte'
import { NavigationMenu as ComponentParts } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/navigation-menu-composition.svelte'
export * from './svelte/ark/index.ts'

export type NavigationMenuProps = ComponentProps<typeof ComponentParts.Root>

/** Editable assembly; customize its markup in ./svelte/navigation-menu-composition.svelte. */
export const NavigationMenu = Object.assign(AssembledComponent, ComponentParts)
