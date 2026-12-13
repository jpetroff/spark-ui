import type { Meta, StoryObj } from '@storybook/react-vite'
import { TreeView } from './react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { compositionStories } from '@/docs/composition.tsx'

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
    branchIndicator: icons.branch,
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

const compose = compositionStories(
  import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
  import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
)
export const ComposeParts: StoryObj = compose.parts
export const ComposeSlots: StoryObj = compose.slots
export const ComposeObject: StoryObj = compose.object
