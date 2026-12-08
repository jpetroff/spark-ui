import type { Meta, StoryObj } from '@storybook/react-vite'
import { Frame } from './react.tsx'

const meta = {
  title: 'Components/Frame',
  component: Frame,
  args: {
    title: 'Isolated preview',
    style: { inlineSize: '20rem', blockSize: '8rem', border: '1px solid currentColor' },
  },
} satisfies Meta<typeof Frame>

export default meta
type Story = StoryObj<typeof meta>

/** Content renders inside an iframe, isolated from the page's styles. */
export const Default: Story = {
  args: {
    children: (
      <p style={{ fontFamily: 'sans-serif', margin: 16 }}>
        This paragraph lives inside the iframe.
      </p>
    ),
  },
}
