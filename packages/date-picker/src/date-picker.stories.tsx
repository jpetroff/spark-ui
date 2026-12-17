import type { ComponentProps } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
import { DatePicker } from './react.tsx'
import { Field } from '@spark/field/react.tsx'
import { compositionStories } from '@/docs/composition.tsx'

/** The control sits in a Field, which labels it. `label` is the story's Field label. */
type StoryArgs = ComponentProps<typeof DatePicker> & { label: string }

const meta = {
  title: 'Components/Date Picker',
  component: DatePicker,
  render: ({ label, ...args }) => (
    <Field label={label}>
      <DatePicker {...args} />
    </Field>
  ),
  args: { label: 'Appointment' },
  parameters: {
    docs: {
      description: {
        component:
          'An editable single-date, day-calendar composition. Its public index documents every nested part prop. Use the compound DatePicker API for ranges or month/year views.',
      },
    },
  },
} satisfies Meta<StoryArgs>

export default meta
type Story = StoryObj<typeof meta>

/** The calendar trigger and the month steppers are outline Buttons; they take every Button change. */
export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Choose date' })
    await expect(trigger).toHaveClass('spark-button', 'spark-button-outline')
    await userEvent.click(trigger)
    const content = await within(document.body).findByRole('application')
    const steppers = content.querySelectorAll(
      '[data-part="prev-trigger"], [data-part="next-trigger"]',
    )
    await expect(steppers).toHaveLength(2)
    for (const stepper of steppers) await expect(stepper).toHaveClass('spark-button-outline')
  },
}
export const Disabled: Story = {
  args: { parts: { root: { disabled: true } } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Choose date' })).toBeDisabled()
  },
}
export const CustomizedWrapper: Story = {
  args: {
    parts: { root: { name: 'appointment' }, input: { placeholder: 'Select an appointment' } },
  },
}

const compose = compositionStories(
  import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
  import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
)
export const ComposeParts: StoryObj = compose.parts
export const ComposeSlots: StoryObj = compose.slots
export const ComposeObject: StoryObj = compose.object
