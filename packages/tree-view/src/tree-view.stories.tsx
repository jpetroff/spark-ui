import type { Meta, StoryObj } from '@storybook/react-vite'
import { TreeView } from './react.tsx'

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
  args: { label: 'Project files', nodes, parts: { root: { defaultExpandedValue: ['src'] } } },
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

/** Replace the text arrow with any icon element; the theme still rotates it when open (Line Awesome is Storybook-only). */
export const IconIndicator: Story = {
  args: { branchIndicator: <i className="las la-angle-right" /> },
}

/**
 * nodeIcon gives every row an icon; leaf icons line up with branch icons because leaf rows
 * reserve the indicator's width (Line Awesome is Storybook-only).
 */
export const WithIcons: Story = {
  args: {
    branchIndicator: <i className="las la-angle-right" />,
    nodeIcon: (_node, { branch, expanded }) => (
      <i className={branch ? (expanded ? 'las la-folder-open' : 'las la-folder') : 'las la-file'} />
    ),
    parts: { root: { defaultExpandedValue: ['src', 'components'] } },
  },
}
