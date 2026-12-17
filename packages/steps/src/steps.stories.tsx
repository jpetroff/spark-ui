import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { Steps } from './react.tsx'
import { compositionStories } from '@/docs/composition.tsx'

const items = [
  { title: 'Account', description: 'Email and password', content: 'Create your account.' },
  { title: 'Billing', description: 'Payment method', content: 'Add a payment method.' },
  { title: 'Review', description: 'Confirm details', content: 'Review and confirm your order.' },
]

const meta = {
  title: 'Components/Steps',
  component: Steps,
  args: { items, completed: 'All set. Your workspace is ready.' },
  parameters: { layout: 'padded' },
} satisfies Meta<typeof Steps>

export default meta
type Story = StoryObj<typeof meta>

/** Back and Next are Buttons (outline and default); they take every Button change. */
export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByText('Create your account.')).toBeVisible()
    await expect(canvas.getByRole('button', { name: 'Back' })).toHaveClass('spark-button-outline')
    const next = canvas.getByRole('button', { name: 'Next' })
    await expect(next).toHaveClass('spark-button', 'spark-button-default')
    await userEvent.click(next)
    await expect(canvas.getByText('Add a payment method.')).toBeVisible()
  },
}
export const SecondStep: Story = { args: { parts: { root: { defaultStep: 1 } } } }
export const Completed: Story = { args: { parts: { root: { defaultStep: 3 } } } }
export const Vertical: Story = { args: { parts: { root: { orientation: 'vertical' } } } }

const compose = compositionStories(
  import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
  import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
)
export const ComposeParts: StoryObj = compose.parts
export const ComposeSlots: StoryObj = compose.slots
export const ComposeObject: StoryObj = compose.object
