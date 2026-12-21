'use client'

import './styles.css'

import type { ComponentProps, ReactNode } from 'react'
import { useMemo, useState } from 'react'
import { createTreeCollection } from './react/ark/index.ts'
import { TreeView as ComponentParts, type TreeViewNodeState } from './react/ark/index.ts'
import { Skeleton } from '@spark/skeleton/react.tsx'
import { IconChevronRight } from '@tabler/icons-react'
export * from './react/ark/index.ts'

/** Simple editable node model; use the compound API for custom collections or async loading. */
export interface TreeViewSampleNode {
  id: string
  name: string
  /** Row icon, rendered in the shared icon slot. Takes precedence over `nodeIcon`. */
  icon?: ReactNode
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
  label: ReactNode
  /** Nodes with globally unique IDs; children create expandable branches. */
  nodes: TreeViewSampleNode[]
  /**
   * Icon for every row without its own `icon`, e.g. folder/file icons. Branch and leaf icons
   * share a column because leaf rows reserve the branch indicator's width.
   */
  nodeIcon?: (node: TreeViewSampleNode, state: TreeViewNodeIconState) => ReactNode
  /** Trailing controls beside each branch or leaf. Use state.focused to tab to the current row's action. */
  nodeActions?: (node: TreeViewSampleNode, state: TreeViewNodeState) => ReactNode
  /** Branch expansion arrow content. Defaults to the Tabler `chevron-right` icon, which the theme rotates when open. */
  branchIndicator?: ReactNode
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
 * Customize this assembly and its documented parts for your application.
 * Ark anatomy and behavior: https://ark-ui.com/docs/components/tree-view
 * @example
 * <TreeView label="Files" nodes={[{ id: "readme", name: "README.md" }]} />
 * <TreeView label="Files" loading={!files} nodes={files ?? []} />
 * <TreeView label="Files" nodes={[{ id: "src", name: "src", childrenCount: 3 }]} parts={{ root: { loadChildren: ({ node }) => fetchChildren(node.id) } }} />
 */
export const TreeView = Object.assign(function TreeView({
  label,
  nodes,
  nodeIcon,
  nodeActions,
  branchIndicator = <IconChevronRight />,
  loading = false,
  loadingCount = 4,
  parts = {},
}: TreeViewProps) {
  const initial = useMemo(
    () =>
      createTreeCollection<TreeViewSampleNode>({
        nodeToValue: (node) => node.id,
        nodeToString: (node) => node.name,
        rootNode: { id: 'ROOT', name: '', children: nodes },
      }),
    [nodes],
  )
  /* Children loaded on demand live in the machine's next collection; new `nodes` start over. */
  const [loaded, setLoaded] = useState<{ from: typeof initial; collection: typeof initial }>()
  const collection = loaded?.from === initial ? loaded.collection : initial
  const skeletonIcon = nodeIcon != null || nodes.some((node) => node.icon != null)

  function renderSkeletons(count: number) {
    return Array.from({ length: count }, (_, index) => (
      <Skeleton.Item key={index} index={index} icon={skeletonIcon} {...parts.skeleton} />
    ))
  }

  function renderIcon(node: TreeViewSampleNode, state: TreeViewNodeIconState): ReactNode {
    const icon = node.icon ?? nodeIcon?.(node, state)
    return icon == null ? null : (
      <span data-slot="icon" aria-hidden="true">
        {icon}
      </span>
    )
  }

  // BranchControl is itself a button. Put its actions beside it inside the branch treeitem.
  function renderBranchRow(node: TreeViewSampleNode, control: ReactNode) {
    if (!nodeActions) return control
    return (
      <ComponentParts.NodeContext>
        {(state) => (
          <div
            data-slot="tree-branch-row"
            data-has-actions=""
            data-selected={state.selected ? '' : undefined}
            data-disabled={state.disabled ? '' : undefined}
          >
            {control}
            <div data-combo="trailing">{nodeActions(node, state)}</div>
          </div>
        )}
      </ComponentParts.NodeContext>
    )
  }

  function renderNode(node: TreeViewSampleNode, indexPath: number[]): ReactNode {
    const branch = collection.isBranchNode(node)
    const leafIcon = branch ? null : renderIcon(node, { branch: false, expanded: false })
    return (
      <ComponentParts.NodeProvider key={node.id} node={node} indexPath={indexPath}>
        {branch ? (
          <ComponentParts.Branch {...parts.branch}>
            {renderBranchRow(
              node,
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
              </ComponentParts.BranchControl>,
            )}
            {/* The branch opens only once its children arrive, so placeholders sit outside it. */}
            <ComponentParts.NodeContext>
              {(state) =>
                state.loading && (
                  <div data-skeleton-group="" aria-hidden="true">
                    {renderSkeletons(Math.min(node.childrenCount ?? loadingCount, loadingCount))}
                  </div>
                )
              }
            </ComponentParts.NodeContext>
            <ComponentParts.BranchContent {...parts.branchContent}>
              {node.children?.map((child, index) => renderNode(child, [...indexPath, index]))}
            </ComponentParts.BranchContent>
          </ComponentParts.Branch>
        ) : (
          <ComponentParts.Item
            data-combo="block"
            data-has-actions={nodeActions ? '' : undefined}
            aria-label={nodeActions ? node.name : undefined}
            {...parts.item}
          >
            {leafIcon != null && <span data-combo="leading">{leafIcon}</span>}
            <span data-combo="mid">
              <ComponentParts.ItemText {...parts.itemText}>{node.name}</ComponentParts.ItemText>
            </span>
            {nodeActions && (
              // Keep the button inside its treeitem without activating the leaf or navigating the tree.
              <div
                data-combo="trailing"
                onClick={(event) => event.stopPropagation()}
                onKeyDown={(event) => event.stopPropagation()}
                onFocus={(event) => event.stopPropagation()}
              >
                <ComponentParts.NodeContext>
                  {(state) => nodeActions(node, state)}
                </ComponentParts.NodeContext>
              </div>
            )}
          </ComponentParts.Item>
        )}
      </ComponentParts.NodeProvider>
    )
  }

  return (
    <ComponentParts.Root
      {...parts.root}
      collection={collection}
      onLoadChildrenComplete={(details) => {
        setLoaded({ from: initial, collection: details.collection })
        parts.root?.onLoadChildrenComplete?.(details)
      }}
    >
      <ComponentParts.Label {...parts.label}>{label}</ComponentParts.Label>
      <ComponentParts.Tree aria-busy={loading || undefined} {...parts.tree}>
        {collection.rootNode.children?.map((node, index) => renderNode(node, [index]))}
        {loading && renderSkeletons(loadingCount)}
      </ComponentParts.Tree>
    </ComponentParts.Root>
  )
}, ComponentParts)
