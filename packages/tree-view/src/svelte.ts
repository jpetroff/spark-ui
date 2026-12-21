import './styles.css'

import type { ComponentProps, Snippet } from 'svelte'
import { TreeView as ComponentParts, type TreeViewNodeState } from './svelte/ark/index.ts'
import AssembledComponent from './svelte/tree-view-composition.svelte'
import type { Skeleton } from '@spark/skeleton/svelte.ts'
export * from './svelte/ark/index.ts'

/** Simple editable node model; use the compound API for custom collections or async loading. */
export interface TreeViewSampleNode {
  id: string
  name: string
  /** Row icon, rendered in the shared icon slot. Takes precedence over `nodeIcon`. */
  icon?: Snippet
  children?: TreeViewSampleNode[]
  /**
   * A branch whose children load on demand: set it (0 or more) and leave `children` out, and
   * pass `parts.root.loadChildren`. While they load, the branch shows that many placeholder
   * rows (at most `loadingCount`); the loaded children are kept by the wrapper.
   */
  childrenCount?: number
}

/** Row state passed to `nodeIcon`. */
export interface TreeViewNodeIconState {
  /** Whether the row is a branch. */
  branch: boolean
  /** Whether the branch is expanded. */
  expanded: boolean
}

/** Editable assembled TreeView. Subcomponents remain available as TreeView.Root, etc. */
export interface TreeViewProps {
  /** Accessible tree label. */
  label: Snippet
  /** Nodes with globally unique IDs; children create expandable branches. */
  nodes: TreeViewSampleNode[]
  /**
   * Icon for every row without its own `icon`, e.g. folder/file icons. Branch and leaf icons
   * share a column because leaf rows reserve the branch indicator's width.
   */
  nodeIcon?: Snippet<[TreeViewSampleNode, TreeViewNodeIconState]>
  /** Trailing controls beside each branch or leaf. Use state.focused to tab to the current row's action. */
  nodeActions?: Snippet<[TreeViewSampleNode, TreeViewNodeState]>
  /** Branch expansion arrow content. Defaults to the Tabler `chevron-right` icon, which the theme rotates when open. */
  branchIndicator?: Snippet
  /**
   * The top-level nodes are on their way. The tree shows `loadingCount` placeholder rows after
   * the nodes it already has and is marked busy. Expanded and selected values given in
   * `parts.root` are kept and apply once their nodes arrive.
   */
  loading?: boolean
  /** Placeholder rows for the top level while loading, and the most for a loading branch. Default 4. */
  loadingCount?: number
  /** Typed primitive props. Customize markup here; use className (React) or class (Svelte). */
  parts?: {
    /** Expanded/selected values, selectionMode, callbacks and render strategy. */
    root?: Omit<
      ComponentProps<typeof ComponentParts.Root<TreeViewSampleNode>>,
      'children' | 'collection'
    >
    /** Tree label props. */
    label?: Omit<ComponentProps<typeof ComponentParts.Label>, 'children'>
    /** Tree container props. */
    tree?: Omit<ComponentProps<typeof ComponentParts.Tree>, 'children'>
    /** Shared branch wrapper props. */
    branch?: Omit<ComponentProps<typeof ComponentParts.Branch>, 'children'>
    /** Shared branch row props. */
    branchControl?: Omit<ComponentProps<typeof ComponentParts.BranchControl>, 'children'>
    /** Expansion indicator props. */
    branchIndicator?: Omit<ComponentProps<typeof ComponentParts.BranchIndicator>, 'children'>
    /** Branch text props. */
    branchText?: Omit<ComponentProps<typeof ComponentParts.BranchText>, 'children'>
    /** Child group props. */
    branchContent?: Omit<ComponentProps<typeof ComponentParts.BranchContent>, 'children'>
    /** Shared leaf row props. */
    item?: Omit<ComponentProps<typeof ComponentParts.Item>, 'children'>
    /** Leaf text props. */
    itemText?: Omit<ComponentProps<typeof ComponentParts.ItemText>, 'children'>
    /** Every placeholder row while loading; `index` varies the text width per row. */
    skeleton?: Omit<ComponentProps<typeof Skeleton.Item>, 'index'>
  }
}

/**
 * Editable markup lives in ./svelte/tree-view-composition.svelte.
 * Content props are snippets; pass primitive state and callbacks through parts.root.
 * Use the compound API for bind:ref and individual primitive bindings.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/tree-view
 * @example
 * <TreeView nodes={[{ id: "readme", name: "README.md" }]}>{#snippet label()}Files{/snippet}</TreeView>
 * <TreeView loading={!files} nodes={files ?? []}>{#snippet label()}Files{/snippet}</TreeView>
 */
export const TreeView = Object.assign(AssembledComponent, ComponentParts)
