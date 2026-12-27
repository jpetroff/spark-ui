import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { expect, waitFor } from 'storybook/test'
import { Input, NativeSelect, Textarea } from './react.tsx'
import { Button } from '@spark/button/react.tsx'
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

/** How far the textarea ends from the inner border edge of its box. */
function insets(textarea: HTMLElement) {
  const box = textarea.closest<HTMLElement>('.spark-input-control')!
  const outer = box.getBoundingClientRect()
  const inner = textarea.getBoundingClientRect()
  const border = parseFloat(getComputedStyle(box).borderTopWidth)
  return {
    top: Math.round(inner.top - outer.top - border),
    right: Math.round(outer.right - inner.right - border),
    bottom: Math.round(outer.bottom - inner.bottom - border),
    left: Math.round(inner.left - outer.left - border),
  }
}

/**
 * The textarea holds the padding, so its scrollbar and resize handle sit on the border of the
 * box, also after resizing.
 */
export const TextareaDefault: Story = {
  render: () => (
    <Field label="Message">
      <Textarea rows={3} placeholder="Write a message…" />
    </Field>
  ),
  play: async ({ canvas, userEvent }) => {
    const textarea = canvas.getByRole('textbox', { name: 'Message' })
    const box = textarea.closest<HTMLElement>('.spark-input-control')!
    const flush = { top: 0, right: 0, bottom: 0, left: 0 }
    await expect(insets(textarea)).toEqual(flush)
    const restingEdge = getComputedStyle(box).borderTopColor
    await userEvent.click(textarea)
    await expect(textarea).toHaveFocus()
    await expect(getComputedStyle(box).borderTopColor).not.toBe('rgba(0, 0, 0, 0)')
    await expect(insets(textarea)).toEqual(flush)
    textarea.blur()
    await expect(getComputedStyle(box).borderTopColor).toBe(restingEdge)
    // The resize handle writes an inline height. The box follows it, and stops it at its minimum.
    for (const height of ['200px', '1px']) {
      textarea.style.height = height
      await expect(insets(textarea)).toEqual(flush)
    }
    textarea.style.height = ''
  },
}

/** Textarea draws the same box; icons stay beside the first line. */
export const TextareaWithIcon: Story = {
  render: () => (
    <Field label="Message">
      <Textarea placeholder="Write a message…" startIcon={icons.comment} />
    </Field>
  ),
  play: async ({ canvas }) => {
    const { right, bottom } = insets(canvas.getByRole('textbox', { name: 'Message' }))
    await expect({ right, bottom }).toEqual({ right: 0, bottom: 0 })
  },
}

/**
 * Slots take any content. startSlot and endSlot are columns beside the first line, topSlot and
 * bottomSlot are rows across the box. Clicking empty space in a slot focuses the textarea, even
 * when the slot holds another control.
 */
export const TextareaWithSlots: Story = {
  render: () => (
    <Field label="Message">
      <Textarea
        rows={3}
        placeholder="Write a message…"
        topSlot={
          <>
            <span>To</span>
            <select aria-label="Recipient">
              <option>Ada</option>
              <option>Grace</option>
            </select>
          </>
        }
        startSlot={<span aria-hidden="true">@</span>}
        endSlot={<Button variant="inline" icon={icons.close} aria-label="Discard" />}
        bottomSlot={
          <>
            <Button variant="inline">Attach</Button>
            <span style={{ marginInlineStart: 'auto' }}>0/200</span>
          </>
        }
      />
    </Field>
  ),
  play: async ({ canvas, userEvent, canvasElement }) => {
    const textarea = canvas.getByRole('textbox', { name: 'Message' })
    for (const side of ['top', 'start', 'end', 'bottom']) {
      textarea.blur()
      await userEvent.click(canvasElement.querySelector(`[data-side='${side}']`)!)
      await expect(textarea).toHaveFocus()
    }
    // Tab order follows the layout.
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Discard' })).toHaveFocus()
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Attach' })).toHaveFocus()
  },
}

/** A disabled control in a slot does not make the box look disabled; a disabled textarea does. */
export const TextareaDisabledWithSlots: Story = {
  render: () => (
    <Field label="Message" parts={{ root: { disabled: true } }}>
      <Textarea
        defaultValue="Thanks for the quick reply."
        startIcon={icons.comment}
        bottomSlot={
          <Button variant="inline" disabled>
            Send
          </Button>
        }
      />
    </Field>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('textbox', { name: 'Message' })).toBeDisabled()
  },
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

function RenamedOption() {
  const [plan, setPlan] = useState('Starter')
  return (
    <div style={{ display: 'grid', gap: '1rem', inlineSize: '16rem' }}>
      <Field label="Workspace">
        <Input defaultValue="Starter" />
      </Field>
      <Field label="Plan">
        <NativeSelect defaultValue="starter">
          <option value="starter">{plan}</option>
          <option value="team">Team</option>
        </NativeSelect>
      </Field>
      <Button onClick={() => setPlan('Basic')}>Rename Starter</Button>
    </div>
  )
}

/** The value lines up with the text of an Input and follows the selected option's label. */
export const NativeSelectValue: Story = {
  render: () => <RenamedOption />,
  play: async ({ canvas, userEvent }) => {
    const select = canvas.getByRole('combobox', { name: 'Plan' })
    const shown = select.querySelector('selectedcontent')
    // Browsers without customizable selects draw the value themselves.
    if (!CSS.supports('appearance', 'base-select')) return
    const input = canvas.getByRole('textbox', { name: 'Workspace' })
    await expect(shown?.getBoundingClientRect().left).toBe(input.getBoundingClientRect().left)
    const middle = (element: Element) => {
      const { top, height } = element.getBoundingClientRect()
      return top + height / 2
    }
    await expect(Math.abs(middle(shown!) - middle(select))).toBeLessThanOrEqual(1)
    await userEvent.click(canvas.getByRole('button', { name: 'Rename Starter' }))
    await waitFor(() => expect(shown).toHaveTextContent('Basic'))
    await userEvent.selectOptions(select, 'team')
    await expect(shown).toHaveTextContent('Team')
  },
}

/** With `multiple` the select is a list box: the options show in place, without a button. */
export const NativeSelectMultiple: Story = {
  render: () => (
    <Field label="Countries">
      <NativeSelect multiple defaultValue={['fi']}>
        <option value="fi">Finland</option>
        <option value="gb">United Kingdom</option>
      </NativeSelect>
    </Field>
  ),
  play: async ({ canvas }) => {
    const list = canvas.getByRole('listbox', { name: 'Countries' })
    await expect(list.querySelector('button')).toBeNull()
  },
}

const compose = compositionStories(
  import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
  import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
)
export const ComposeParts: StoryObj = compose.parts
export const ComposeSlots: StoryObj = compose.slots
export const ComposeObject: StoryObj = compose.object
