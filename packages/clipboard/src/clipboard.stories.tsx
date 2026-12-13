import type { Meta, StoryObj } from '@storybook/react-vite'
import { Clipboard } from './react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { compositionStories } from '@/docs/composition.tsx'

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

const compose = compositionStories(
  import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
  import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
)
export const ComposeParts: StoryObj = compose.parts
export const ComposeSlots: StoryObj = compose.slots
export const ComposeObject: StoryObj = compose.object
