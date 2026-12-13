import type { Meta, StoryObj } from '@storybook/react-vite'
import { QrCode } from './react.tsx'
import { compositionStories } from '@/docs/composition.tsx'

const meta = {
  title: 'Components/QrCode',
  component: QrCode,
  args: {
    label: 'Link to spark-ui.dev',
    parts: { root: { defaultValue: 'https://spark-ui.dev' } },
  },
} satisfies Meta<typeof QrCode>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const WithDownload: Story = { args: { downloadLabel: 'Download PNG' } }
export const WithOverlay: Story = {
  args: {
    overlay: <strong>S</strong>,
    parts: { root: { defaultValue: 'https://spark-ui.dev', encoding: { ecc: 'H' } } },
  },
}

const compose = compositionStories(
  import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
  import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
)
export const ComposeParts: StoryObj = compose.parts
export const ComposeSlots: StoryObj = compose.slots
export const ComposeObject: StoryObj = compose.object
