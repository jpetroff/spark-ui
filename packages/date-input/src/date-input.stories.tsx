import type { Meta, StoryObj } from '@storybook/react-vite'
import { parseDate } from '@internationalized/date'
import { DateInput } from './react.tsx'

const meta = {
  title: 'Components/DateInput',
  component: DateInput,
  args: { label: 'Birth date' },
} satisfies Meta<typeof DateInput>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const WithValue: Story = {
  args: { parts: { root: { defaultValue: [parseDate('1990-06-15')] } } },
}
export const Invalid: Story = { args: { parts: { root: { invalid: true } } } }
export const Disabled: Story = {
  args: { parts: { root: { disabled: true, defaultValue: [parseDate('2024-01-01')] } } },
}
