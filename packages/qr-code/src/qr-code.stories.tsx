import type { Meta, StoryObj } from '@storybook/react-vite'
import { QrCode } from './react.tsx'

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
