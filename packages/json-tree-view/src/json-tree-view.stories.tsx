import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { IconChevronRight } from '@tabler/icons-react'
import { JsonTreeView } from './react.tsx'
import { compositionStories } from '@/docs/composition.tsx'

const meta = {
  title: 'Components/JSON Tree View',
  component: JsonTreeView,
  parameters: { layout: 'padded' },
  args: {
    label: 'Project configuration',
    data: {
      name: 'Spark UI',
      version: 1,
      enabled: true,
      frameworks: ['React', 'Svelte'],
      theme: { mode: 'dark', accent: null },
    },
  },
} satisfies Meta<typeof JsonTreeView>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Expanded: Story = { args: { parts: { root: { defaultExpandedDepth: 3 } } } }
export const RowHighlight: Story = {
  args: {
    parts: {
      root: { defaultExpandedDepth: 2 },
      tree: { arrow: <IconChevronRight /> },
    },
  },
  play: async ({ canvas, userEvent }) => {
    const row = canvas.getByRole('treeitem', { name: 'mode: "dark"' })
    await userEvent.click(row)
    await expect(row).toHaveAttribute('aria-selected', 'true')
    await userEvent.hover(canvas.getByRole('treeitem', { name: 'accent: null' }))
  },
}

export const WithoutSelection: Story = {
  args: {
    parts: {
      root: { defaultExpandedDepth: 1, selectedValue: [] },
      tree: { arrow: <IconChevronRight /> },
    },
  },
  play: async ({ canvas, userEvent }) => {
    const row = canvas.getByRole('treeitem', { name: 'enabled: true' })
    await userEvent.click(row)
    await expect(row).toHaveAttribute('aria-selected', 'false')
  },
}

export const LongLines: Story = {
  args: {
    data: {
      name: 'Spark UI',
      description: 'Shared components for building accessible interfaces with React and Svelte.',
      dependencies: { '@spark/json-tree-view': '1.4.0', '@spark/tree-view': '1.4.0' },
    },
    parts: {
      root: { defaultExpandedDepth: 1, style: { maxWidth: '24rem' } },
      tree: { arrow: <IconChevronRight /> },
    },
  },
}

export const CustomizedWrapper: Story = {
  args: {
    parts: { root: { quotesOnKeys: false, maxPreviewItems: 2 }, tree: { style: { fontSize: 13 } } },
  },
}

const compose = compositionStories(
  import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
  import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
)
export const ComposeParts: StoryObj = compose.parts
export const ComposeObject: StoryObj = compose.object
