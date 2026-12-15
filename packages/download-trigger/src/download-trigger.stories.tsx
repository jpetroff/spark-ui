import type { Meta, StoryObj } from '@storybook/react-vite'
import { DownloadTrigger } from './react.tsx'

const meta = {
  title: 'Components/DownloadTrigger',
  component: DownloadTrigger,
  args: {
    data: 'name,role\nAda,Engineer\nGrace,Admiral\n',
    fileName: 'team.csv',
    mimeType: 'text/csv',
    children: 'Download CSV',
  },
} satisfies Meta<typeof DownloadTrigger>

export default meta
type Story = StoryObj<typeof meta>

/** Renders a native button; give it a class or wrap it with asChild to style it. */
export const Default: Story = {}
export const AsButton: Story = {
  args: { className: 'spark-button spark-button-secondary', 'data-combo': 'block' } as never,
}
