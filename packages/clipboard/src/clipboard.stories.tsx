import type { Meta, StoryObj } from '@storybook/react-vite'
import { Clipboard } from './react.tsx'
import { icons } from '@/icons-tabler.tsx'

const meta = {
  title: 'Components/Clipboard',
  component: Clipboard,
  args: {
    label: 'Invite link',
    parts: { root: { defaultValue: 'https://spark-ui.dev/invite/7f3k2' } },
    icon: icons.copy,
    copiedIcon: icons.check,
  },
  decorators: [(Story) => <div style={{ inlineSize: '22rem' }}>{Story()}</div>],
} satisfies Meta<typeof Clipboard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const CustomLabels: Story = {
  args: { label: 'API key', copyLabel: 'Copy API key', copiedLabel: 'API key copied' },
}
