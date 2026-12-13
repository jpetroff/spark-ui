import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { Pagination } from './react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { compositionStories } from '@/docs/composition.tsx'

const meta = {
  title: 'Components/Pagination',
  component: Pagination,
  args: {
    prevIcon: icons.prev,
    nextIcon: icons.branch,
    ellipsisIcon: icons.more,
    parts: { root: { count: 120, pageSize: 10 } },
  },
} satisfies Meta<typeof Pagination>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Next page' }))
    await expect(canvas.getByText('2')).toHaveAttribute('aria-current', 'page')
  },
}
export const MiddlePage: Story = {
  args: { parts: { root: { count: 120, pageSize: 10, defaultPage: 6 } } },
}
export const FewPages: Story = { args: { parts: { root: { count: 30, pageSize: 10 } } } }

const compose = compositionStories(
  import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
  import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
)
export const ComposeParts: StoryObj = compose.parts
export const ComposeSlots: StoryObj = compose.slots
export const ComposeObject: StoryObj = compose.object
