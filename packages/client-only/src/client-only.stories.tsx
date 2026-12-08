import type { Meta, StoryObj } from '@storybook/react-vite'
import { ClientOnly } from './react.tsx'

const meta = {
  title: 'Components/ClientOnly',
  component: ClientOnly,
  args: {
    fallback: <span>Loading on the server…</span>,
    children: <span>Rendered in the browser at {new Date().toLocaleTimeString()}.</span>,
  },
} satisfies Meta<typeof ClientOnly>

export default meta
type Story = StoryObj<typeof meta>

/** Children render only after hydration; the fallback renders during SSR. */
export const Default: Story = {}
