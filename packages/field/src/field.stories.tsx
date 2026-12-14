import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { Field } from './react.tsx'
import { Input, NativeSelect, Textarea } from '@spark/input/react.tsx'
import { Combobox } from '@spark/combobox/react.tsx'
import { Select } from '@spark/select/react.tsx'
import { Slider } from '@spark/slider/react.tsx'
import { compositionStories } from '@/docs/composition.tsx'

const countries = [
  { value: 'fi', label: 'Finland' },
  { value: 'fr', label: 'France' },
  { value: 'de', label: 'Germany' },
]

/**
 * Field is a wrapper: it draws the label, required marker, helper text and error text, and
 * shares ids and the required, invalid, disabled and read-only states with whatever control it
 * wraps. The controls carry no label of their own.
 */
const meta = {
  title: 'Components/Field',
  component: Field.Root,
  args: { disabled: false, invalid: false, readOnly: false, required: false },
  decorators: [(Story) => <div style={{ inlineSize: '20rem' }}>{Story()}</div>],
  render: (args) => (
    <Field.Root {...args}>
      <Field.Label>
        Email <Field.RequiredIndicator />
      </Field.Label>
      <Input type="email" placeholder="you@example.com" />
      <Field.HelperText>Enter your email address.</Field.HelperText>
      <Field.ErrorText>Enter a valid email address.</Field.ErrorText>
    </Field.Root>
  ),
} satisfies Meta<typeof Field.Root>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: 'Email' })
    await expect(input).toHaveAccessibleDescription('Enter your email address.')
  },
}
export const Required: Story = { args: { required: true } }
export const Invalid: Story = {
  args: { invalid: true },
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: 'Email' })
    await expect(input).toHaveAttribute('aria-invalid', 'true')
    await expect(input).toHaveAccessibleDescription(
      'Enter a valid email address. Enter your email address.',
    )
  },
}
export const Disabled: Story = { args: { disabled: true } }
export const ReadOnly: Story = { args: { readOnly: true } }

/** The assembled Field takes the control as its child. */
export const CustomizedWrapper: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Editable assembled component from the public component index. The parts prop forwards typed props to each nested primitive; change the source to add or remove parts.',
      },
    },
  },
  render: (args) => (
    <Field
      label="Email"
      helperText="Enter your email address."
      errorText="Enter a valid email address."
      parts={{ root: args }}
    >
      <Input type="email" placeholder="you@example.com" />
    </Field>
  ),
}

/** `labelEnd` puts extra content, such as a hint or a counter, at the end of the label row. */
export const WithLabelEnd: Story = {
  render: (args) => (
    <Field label="Bio" labelEnd={<small>Markdown supported</small>} parts={{ root: args }}>
      <Textarea rows={3} placeholder="Tell us about yourself" />
    </Field>
  ),
}

export const WithTextarea: Story = {
  render: (args) => (
    <Field label="Message" helperText="Tell us how we can help." parts={{ root: args }}>
      <Textarea placeholder="Write a message…" />
    </Field>
  ),
}

export const WithNativeSelect: Story = {
  render: (args) => (
    <Field label="Country" parts={{ root: args }}>
      <NativeSelect defaultValue="">
        <option value="" disabled>
          Select a country
        </option>
        {countries.map((country) => (
          <option key={country.value} value={country.value}>
            {country.label}
          </option>
        ))}
      </NativeSelect>
    </Field>
  ),
}

/** Combobox reads the field context: the Field label names its input, helper text describes it. */
export const WithCombobox: Story = {
  args: { required: true },
  decorators: [(Story) => <div style={{ minBlockSize: '14rem' }}>{Story()}</div>],
  render: (args) => (
    <Field
      label="Country"
      helperText="Used for shipping."
      errorText="Choose a country."
      parts={{ root: args }}
    >
      <Combobox items={countries} />
    </Field>
  ),
  play: async ({ canvas }) => {
    const input = canvas.getByRole('combobox', { name: 'Country' })
    await expect(input).toHaveAccessibleDescription('Used for shipping.')
    await expect(input).toBeRequired()
  },
}

/** Field state reaches the child: invalid and disabled come from Field.Root. */
export const WithComboboxInvalid: Story = {
  args: { invalid: true },
  decorators: WithCombobox.decorators,
  render: WithCombobox.render,
  play: async ({ canvas }) => {
    const input = canvas.getByRole('combobox', { name: 'Country' })
    await expect(input).toHaveAttribute('aria-invalid', 'true')
    await expect(input).toHaveAccessibleDescription('Choose a country. Used for shipping.')
  },
}

export const WithSelect: Story = {
  decorators: [(Story) => <div style={{ minBlockSize: '12rem' }}>{Story()}</div>],
  render: (args) => (
    <Field label="Country" parts={{ root: args }}>
      <Select items={countries} />
    </Field>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('combobox', { name: 'Country' })).toBeVisible()
  },
}

/** Slider takes its accessible name from the Field label and its state from Field.Root. */
export const WithSlider: Story = {
  render: (args) => (
    <Field label="Volume" helperText="Applies to all devices." parts={{ root: args }}>
      <Slider parts={{ root: { defaultValue: [40] } }} />
    </Field>
  ),
  play: async ({ canvas, args }) => {
    const thumb = canvas.getByRole('slider', { name: 'Volume' })
    await expect(thumb).toHaveAccessibleDescription('Applies to all devices.')
    if (args.disabled) await expect(thumb).toHaveAttribute('aria-disabled', 'true')
  },
}

export const WithSliderDisabled: Story = {
  args: { disabled: true },
  render: WithSlider.render,
  play: WithSlider.play,
}

const compose = compositionStories(
  import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
  import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
)
export const ComposeParts: StoryObj = compose.parts
export const ComposeSlots: StoryObj = compose.slots
export const ComposeObject: StoryObj = compose.object
