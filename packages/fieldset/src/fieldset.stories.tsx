import type { Meta, StoryObj } from '@storybook/react-vite'
import { Fieldset } from './react.tsx'
import { Field } from '@spark/field/react.tsx'
import { Checkbox } from '@spark/checkbox/react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { compositionStories } from '@/docs/composition.tsx'

const meta = {
  title: 'Components/Fieldset',
  component: Fieldset,
  args: {
    legend: 'Contact details',
    helperText: 'We only use these for order updates.',
    children: (
      <>
        <Field label="Email" />
        <Field label="Phone" />
      </>
    ),
  },
  decorators: [(Story) => <div style={{ inlineSize: '22rem' }}>{Story()}</div>],
} satisfies Meta<typeof Fieldset>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Invalid: Story = {
  args: { errorText: 'Add at least one way to reach you.', parts: { root: { invalid: true } } },
}
export const Disabled: Story = { args: { parts: { root: { disabled: true } } } }
export const Checkboxes: Story = {
  args: {
    legend: 'Notifications',
    helperText: undefined,
    children: (
      <>
        <Checkbox
          label="Order updates"
          indicator={icons.check}
          indeterminateIndicator={icons.minus}
        />
        <Checkbox
          label="Product news"
          indicator={icons.check}
          indeterminateIndicator={icons.minus}
        />
      </>
    ),
  },
}

const compose = compositionStories(
  import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
  import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
)
export const ComposeParts: StoryObj = compose.parts
export const ComposeSlots: StoryObj = compose.slots
export const ComposeObject: StoryObj = compose.object
