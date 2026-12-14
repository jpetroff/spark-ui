import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { Input, NativeSelect, Textarea } from './react.tsx'
import { Field } from '@spark/field/react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { compositionStories } from '@/docs/composition.tsx'

/**
 * Native text controls drawn in a control box. They carry no label: wrap them in Field, which
 * names them and shares its state, or pass aria-label. Stories here use Field.Root args for the
 * required, invalid, disabled and read-only states.
 */
const meta = {
  title: 'Components/Input',
  component: Input,
  args: { 'aria-label': 'Name', placeholder: 'Ada Lovelace' },
  decorators: [(Story) => <div style={{ inlineSize: '20rem' }}>{Story()}</div>],
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('textbox', { name: 'Name' })).toBeVisible()
  },
}

const search = icons.search
const mail = icons.mail
const close = icons.close

/**
 * Icons and the clear button sit inside the control box. The box draws the focus ring with
 * :focus-within, and clicking an icon focuses the input. `clearable` adds an inline Button
 * (variant="inline") while the input has a value; it never changes the control height.
 */
export const WithIcons: Story = {
  render: () => (
    <Field label="Search">
      <Input
        type="search"
        placeholder="Search projects"
        defaultValue="Spark"
        startIcon={search}
        clearable
        clearLabel="Clear search"
        clearIcon={close}
      />
    </Field>
  ),
  play: async ({ canvas, userEvent, canvasElement }) => {
    const input = canvas.getByRole('searchbox', { name: 'Search' })
    const control = canvasElement.querySelector<HTMLElement>('.spark-input-control')!
    const height = control.getBoundingClientRect().height
    // Icons ignore pointer events, so a click on one lands on the box, which focuses the input.
    await userEvent.click(control)
    await expect(input).toHaveFocus()
    await expect(control).toHaveStyle({ outlineStyle: 'solid' })
    await userEvent.tab()
    const clear = canvas.getByRole('button', { name: 'Clear search' })
    await expect(clear).toHaveFocus()
    await expect(control).toHaveStyle({ outlineStyle: 'solid' })
    // Clearing empties the input, returns focus to it and removes the button.
    await userEvent.click(clear)
    await expect(input).toHaveValue('')
    await expect(input).toHaveFocus()
    await expect(canvas.queryByRole('button', { name: 'Clear search' })).toBeNull()
    await expect(control.getBoundingClientRect().height).toBe(height)
    // Typing brings it back.
    await userEvent.type(input, 'ui')
    await expect(canvas.getByRole('button', { name: 'Clear search' })).toBeVisible()
    await expect(control.getBoundingClientRect().height).toBe(height)
  },
}

/** A disabled or read-only Field hides the clear button. */
export const ClearableDisabled: Story = {
  render: () => (
    <Field label="Search" parts={{ root: { disabled: true } }}>
      <Input type="search" defaultValue="Spark" startIcon={search} clearable />
    </Field>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('searchbox', { name: 'Search' })).toBeDisabled()
    await expect(canvas.queryByRole('button', { name: 'Clear' })).toBeNull()
  },
}

export const WithEndIcon: Story = {
  render: () => (
    <Field label="Email">
      <Input type="email" placeholder="you@example.com" endIcon={mail} />
    </Field>
  ),
}

export const InvalidWithIcon: Story = {
  render: () => (
    <Field label="Email" errorText="Enter a valid address." parts={{ root: { invalid: true } }}>
      <Input type="email" defaultValue="ada@" endIcon={mail} />
    </Field>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('textbox', { name: 'Email' })).toHaveAttribute(
      'aria-invalid',
      'true',
    )
  },
}

/** Textarea draws the same box; icons stay beside the first line. */
export const TextareaWithIcon: Story = {
  render: () => (
    <Field label="Message">
      <Textarea placeholder="Write a message…" startIcon={icons.comment} />
    </Field>
  ),
}

/** NativeSelect keeps the browser's own option list inside the same box. */
export const NativeSelectWithIcon: Story = {
  render: () => (
    <Field label="Country">
      <NativeSelect defaultValue="fi" startIcon={icons.globe}>
        <option value="fi">Finland</option>
        <option value="gb">United Kingdom</option>
      </NativeSelect>
    </Field>
  ),
}

const compose = compositionStories(
  import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
  import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
)
export const ComposeParts: StoryObj = compose.parts
export const ComposeSlots: StoryObj = compose.slots
export const ComposeObject: StoryObj = compose.object
