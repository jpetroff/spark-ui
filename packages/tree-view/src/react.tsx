'use client'

import './styles.css'

import type { ComponentProps, ReactNode } from 'react'
import { useMemo } from 'react'
import { createTreeCollection } from './react/ark/index.ts'
import { TreeView as ComponentParts } from './react/ark/index.ts'
import { IconChevronRight } from '@tabler/icons-react'
export * from './react/ark/index.ts'

/** Simple editable node model; use the compound API for custom collections or async loading. */
export interface TreeViewSampleNode {
  id: string
  name: string
  /** Row icon, rendered in the shared icon slot. Takes precedence over `nodeIcon`. */
  icon?: ReactNode
  children?: TreeViewSampleNode[]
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
  label: ReactNode
  /** Nodes with globally unique IDs; children create expandable branches. */
  nodes: TreeViewSampleNode[]
  /**
   * Icon for every row without its own `icon`, e.g. folder/file icons. Branch and leaf icons
   * share a column because leaf rows reserve the branch indicator's width.
   */
  nodeIcon?: (node: TreeViewSampleNode, state: TreeViewNodeIconState) => ReactNode
  /** Branch expansion arrow content. Defaults to the Tabler `chevron-right` icon, which the theme rotates when open. */
  branchIndicator?: ReactNode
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
  }
}

/**
 * Customize this assembly and its documented parts for your application.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/tree-view
 * @example
 * <TreeView label="Files" nodes={[{ id: "readme", name: "README.md" }]} />
 */
export const TreeView = Object.assign(function TreeView({
  label,
  nodes,
  nodeIcon,
  branchIndicator = <IconChevronRight />,
  parts = {},
}: TreeViewProps) {
  const collection = useMemo(
    () =>
      createTreeCollection<TreeViewSampleNode>({
        nodeToValue: (node) => node.id,
        nodeToString: (node) => node.name,
        rootNode: { id: 'ROOT', name: '', children: nodes },
      }),
    [nodes],
  )

  function renderIcon(node: TreeViewSampleNode, state: TreeViewNodeIconState): ReactNode {
    const icon = node.icon ?? nodeIcon?.(node, state)
    return icon == null ? null : (
      <span data-slot="icon" aria-hidden="true">
        {icon}
      </span>
    )
  }

  function renderNode(node: TreeViewSampleNode, indexPath: number[]): ReactNode {
    const leafIcon = node.children?.length
      ? null
      : renderIcon(node, { branch: false, expanded: false })
    return (
      <ComponentParts.NodeProvider key={node.id} node={node} indexPath={indexPath}>
        {node.children?.length ? (
          <ComponentParts.Branch {...parts.branch}>
            <ComponentParts.BranchControl data-combo="block" {...parts.branchControl}>
              <span data-combo="leading">
                <ComponentParts.BranchIndicator aria-hidden="true" {...parts.branchIndicator}>
                  {branchIndicator}
                </ComponentParts.BranchIndicator>
                <ComponentParts.NodeContext>
                  {(state) => renderIcon(node, { branch: true, expanded: state.expanded })}
                </ComponentParts.NodeContext>
              </span>
              <span data-combo="mid">
                <ComponentParts.BranchText {...parts.branchText}>
                  {node.name}
                </ComponentParts.BranchText>
              </span>
            </ComponentParts.BranchControl>
            <ComponentParts.BranchContent {...parts.branchContent}>
              {node.children.map((child, index) => renderNode(child, [...indexPath, index]))}
            </ComponentParts.BranchContent>
          </ComponentParts.Branch>
        ) : (
          <ComponentParts.Item data-combo="block" {...parts.item}>
            {leafIcon != null && <span data-combo="leading">{leafIcon}</span>}
            <span data-combo="mid">
              <ComponentParts.ItemText {...parts.itemText}>{node.name}</ComponentParts.ItemText>
            </span>
          </ComponentParts.Item>
        )}
      </ComponentParts.NodeProvider>
    )
  }

  return (
    <ComponentParts.Root {...parts.root} collection={collection}>
      <ComponentParts.Label {...parts.label}>{label}</ComponentParts.Label>
      <ComponentParts.Tree {...parts.tree}>
        {nodes.map((node, index) => renderNode(node, [index]))}
      </ComponentParts.Tree>
    </ComponentParts.Root>
  )
}, ComponentParts)
