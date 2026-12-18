import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, waitFor } from 'storybook/test'
import { TreeView, type TreeViewSampleNode } from './react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { compositionStories } from '@/docs/composition.tsx'
import { useSimulatedLoad } from '@/docs/simulated-load.ts'

const nodes = [
  {
    id: 'src',
    name: 'src',
    children: [
      { id: 'app', name: 'app.tsx' },
      { id: 'styles', name: 'styles.css' },
      { id: 'components', name: 'components', children: [{ id: 'button', name: 'button.tsx' }] },
    ],
  },
  { id: 'readme', name: 'README.md' },
]
const meta = {
  title: 'Components/Tree View',
  component: TreeView,
  args: {
    label: 'Project files',
    nodes,
    parts: { root: { defaultExpandedValue: ['src'] } },
  },
} satisfies Meta<typeof TreeView>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const MultipleSelection: Story = {
  args: {
    parts: {
      root: {
        selectionMode: 'multiple',
        defaultExpandedValue: ['src'],
        defaultSelectedValue: ['app', 'styles'],
      },
    },
  },
}
export const CustomizedWrapper: Story = {
  args: {
    label: 'Source explorer',
    parts: {
      root: { defaultExpandedValue: ['src', 'components'] },
      tree: { style: { minWidth: 280 } },
    },
  },
}

/**
 * nodeIcon gives every row an icon; leaf icons line up with branch icons because leaf rows
 * reserve the indicator's width (Tabler icons are Storybook-only).
 */
export const WithIcons: Story = {
  args: {
    nodeIcon: (_node, { branch, expanded }) =>
      branch ? (expanded ? icons.folderOpen : icons.folder) : icons.file,
    parts: { root: { defaultExpandedValue: ['src', 'components'] } },
  },
}

/** The top level is loading: placeholder rows line up with leaf rows, and the tree is busy. */
export const InitialLoading: Story = {
  args: { nodes: [], loading: true, nodeIcon: () => icons.file },
  play: async ({ canvas }) => {
    const tree = canvas.getByRole('tree')
    await expect(tree).toHaveAttribute('aria-busy', 'true')
    await expect(tree.querySelectorAll('[data-skeleton="item"]')).toHaveLength(4)
  },
}

/** Nodes arrive after a moment; the expanded value given up front applies once they do. */
export const LoadingThenLoaded: Story = {
  render: function LoadingThenLoaded(args) {
    const { loading, data } = useSimulatedLoad(nodes)
    return <TreeView {...args} loading={loading} nodes={data ?? []} />
  },
  play: async ({ canvas }) => {
    await waitFor(() => expect(canvas.getByRole('treeitem', { name: 'app.tsx' })).toBeVisible(), {
      timeout: 4000,
    })
    await expect(canvas.getByRole('tree')).not.toHaveAttribute('aria-busy')
  },
}

const lazyChildren: Record<string, TreeViewSampleNode[]> = {
  docs: [
    { id: 'guide', name: 'guide.md' },
    { id: 'api', name: 'api.md' },
  ],
  assets: [
    { id: 'logo', name: 'logo.svg' },
    { id: 'icons', name: 'icons', childrenCount: 2 },
    { id: 'fonts', name: 'fonts', childrenCount: 1 },
  ],
  icons: [
    { id: 'add', name: 'add.svg' },
    { id: 'remove', name: 'remove.svg' },
  ],
  fonts: [{ id: 'root-ui', name: 'pt-root-ui.woff2' }],
}

/**
 * Branches load their children when opened. childrenCount tells the tree a node is a branch and
 * how many placeholder rows to show while parts.root.loadChildren runs.
 */
export const LazyBranches: Story = {
  args: {
    nodes: [
      { id: 'docs', name: 'docs', childrenCount: 2 },
      { id: 'assets', name: 'assets', childrenCount: 3 },
      { id: 'license', name: 'LICENSE' },
    ],
    nodeIcon: (_node, { branch, expanded }) =>
      branch ? (expanded ? icons.folderOpen : icons.folder) : icons.file,
    parts: {
      root: {
        loadChildren: ({ node }) =>
          new Promise((resolve) => setTimeout(() => resolve(lazyChildren[node.id] ?? []), 1200)),
      },
    },
  },
  play: async ({ canvas, userEvent }) => {
    // The branch row (BranchControl) toggles the branch; the treeitem wraps it and its children.
    await userEvent.click(canvas.getByText('docs'))
    const placeholders = await waitFor(() => {
      const group = canvas.getByRole('tree').querySelector('[data-skeleton-group]')
      if (!group) throw new Error('no placeholders yet')
      return group.querySelectorAll('[data-skeleton="item"]')
    })
    await expect(placeholders).toHaveLength(2)
    await waitFor(() => expect(canvas.getByRole('treeitem', { name: 'guide.md' })).toBeVisible(), {
      timeout: 4000,
    })
    await expect(canvas.getByRole('tree').querySelector('[data-skeleton-group]')).toBeNull()
  },
}

const compose = compositionStories(
  import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
  import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
)
export const ComposeParts: StoryObj = compose.parts
export const ComposeSlots: StoryObj = compose.slots
export const ComposeObject: StoryObj = compose.object
