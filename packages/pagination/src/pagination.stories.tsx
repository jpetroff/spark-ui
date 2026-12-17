import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { Pagination } from './react.tsx'
import { compositionStories } from '@/docs/composition.tsx'

const meta = {
  title: 'Components/Pagination',
  component: Pagination,
  args: {
    parts: { root: { count: 120, pageSize: 10 } },
  },
} satisfies Meta<typeof Pagination>

export default meta
type Story = StoryObj<typeof meta>

/** Previous, next and every page are ghost Buttons; the current page adds the selected fill. */
export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const next = canvas.getByRole('button', { name: 'Next page' })
    await expect(next).toHaveClass('spark-button', 'spark-button-ghost')
    await userEvent.click(next)
    const page = canvas.getByText('2').closest('button')
    await expect(page).toHaveClass('spark-button', 'spark-button-ghost')
    await expect(page).toHaveAttribute('aria-current', 'page')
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
