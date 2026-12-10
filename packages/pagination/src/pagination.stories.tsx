import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { Pagination } from './react.tsx'
import { icons } from '@/icons.tsx'

const meta = {
  title: 'Components/Pagination',
  component: Pagination,
  args: { parts: { root: { count: 120, pageSize: 10 } } },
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
/** Replace the text arrows and gap ellipsis with icons (Line Awesome is Storybook-only). */
export const WithIcons: Story = {
  args: {
    prevIcon: <span style={{ display: 'inline-flex', rotate: '180deg' }}>{icons.arrow}</span>,
    nextIcon: icons.arrow,
    ellipsisIcon: icons.more,
    parts: { root: { count: 120, pageSize: 10, defaultPage: 6 } },
  },
}
