import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { Button } from '@spark/button/react.tsx'
import { Field } from './react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { compositionStories } from '@/docs/composition.tsx'

const meta = {
  title: 'Components/Field',
  component: Field.Root,
  args: { disabled: false, invalid: false, readOnly: false, required: false },
  render: (args) => (
    <Field.Root {...args}>
      <Field.Label>
        Email <Field.RequiredIndicator />
      </Field.Label>
      <Field.Input type="email" placeholder="you@example.com" />
      <Field.HelperText>Enter your email address.</Field.HelperText>
      <Field.ErrorText>Enter a valid email address.</Field.ErrorText>
    </Field.Root>
  ),
} satisfies Meta<typeof Field.Root>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Required: Story = { args: { required: true } }
export const Invalid: Story = { args: { invalid: true } }
export const Disabled: Story = { args: { disabled: true } }
export const ReadOnly: Story = { args: { readOnly: true } }
export const Textarea: Story = {
  render: (args) => (
    <Field.Root {...args}>
      <Field.Label>Message</Field.Label>
      <Field.Textarea placeholder="Write a message…" />
      <Field.HelperText>Tell us how we can help.</Field.HelperText>
    </Field.Root>
  ),
}
export const Select: Story = {
  render: (args) => (
    <Field.Root {...args}>
      <Field.Label>Country</Field.Label>
      <Field.Select defaultValue="">
        <option value="" disabled>
          Select a country
        </option>
        <option value="fi">Finland</option>
        <option value="gb">United Kingdom</option>
        <option value="us">United States</option>
      </Field.Select>
    </Field.Root>
  ),
}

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
      parts={{ root: args, input: { type: 'email', placeholder: 'you@example.com' } }}
    />
  ),
}

const search = icons.search
const mail = icons.mail
const close = icons.close

/**
 * Icons and extra items sit inside the control box. The box draws the focus ring with
 * :focus-within, and clicking an icon focuses the input.
 */
export const WithIcons: Story = {
  render: (args) => (
    <Field
      label="Search"
      startIcon={search}
      endSlot={
        <Button
          icon={close}
          parts={{ button: { variant: 'ghost', size: 'sm', 'aria-label': 'Clear search' } }}
        />
      }
      parts={{ root: args, input: { type: 'search', placeholder: 'Search projects' } }}
    />
  ),
  play: async ({ canvas, userEvent, canvasElement }) => {
    const input = canvas.getByRole('searchbox', { name: 'Search' })
    const control = canvasElement.querySelector('.spark-field-control')!
    // Icons ignore pointer events, so a click on one lands on the box, which focuses the input.
    await userEvent.click(control)
    await expect(input).toHaveFocus()
    await expect(control).toHaveStyle({ outlineStyle: 'solid' })
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Clear search' })).toHaveFocus()
    await expect(control).toHaveStyle({ outlineStyle: 'solid' })
  },
}

export const WithEndIcon: Story = {
  render: (args) => (
    <Field
      label="Email"
      endIcon={mail}
      parts={{ root: args, input: { type: 'email', placeholder: 'you@example.com' } }}
    />
  ),
}

export const InvalidWithIcon: Story = {
  args: { invalid: true },
  render: WithEndIcon.render,
}

export const DisabledWithIcon: Story = {
  args: { disabled: true },
  render: WithIcons.render,
}

/** Compound usage: Field.Control wraps a textarea; icons stay beside the first line. */
export const TextareaWithIcon: Story = {
  render: (args) => (
    <Field.Root {...args}>
      <Field.Label>Message</Field.Label>
      <Field.Control>
        <span data-slot="icon" aria-hidden="true">
          {icons.comment}
        </span>
        <Field.Textarea placeholder="Write a message…" />
      </Field.Control>
    </Field.Root>
  ),
}

/** Compound usage with a native select inside the control box. */
export const SelectWithIcon: Story = {
  render: (args) => (
    <Field.Root {...args}>
      <Field.Label>Country</Field.Label>
      <Field.Control>
        <span data-slot="icon" aria-hidden="true">
          {icons.globe}
        </span>
        <Field.Select defaultValue="fi">
          <option value="fi">Finland</option>
          <option value="gb">United Kingdom</option>
        </Field.Select>
      </Field.Control>
    </Field.Root>
  ),
}

const compose = compositionStories(
  import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
  import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
)
export const ComposeParts: StoryObj = compose.parts
export const ComposeSlots: StoryObj = compose.slots
export const ComposeObject: StoryObj = compose.object
