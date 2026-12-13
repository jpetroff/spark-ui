import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { Button } from './react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { compositionStories } from '@/docs/composition.tsx'

const meta = {
  title: 'Components/Button',
  component: Button.Root,
  args: { children: 'Button' },
  argTypes: {
    variant: { control: 'select', options: ['default', 'secondary', 'outline', 'ghost'] },
    size: { control: 'select', options: ['default', 'sm', 'lg', 'icon'] },
  },
} satisfies Meta<typeof Button.Root>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Secondary: Story = { args: { variant: 'secondary' } }
export const Outline: Story = { args: { variant: 'outline' } }
export const Ghost: Story = { args: { variant: 'ghost' } }
export const Small: Story = { args: { size: 'sm' } }
export const Large: Story = { args: { size: 'lg' } }
export const Disabled: Story = { args: { disabled: true } }
export const Icon: Story = { args: { size: 'icon', children: '+', 'aria-label': 'Add item' } }

export const CustomizedWrapper: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Editable assembled component from the public component index. The parts prop forwards typed props to each nested primitive; change the source to add or remove parts.',
      },
    },
  },
  render: () => (
    <Button parts={{ button: { variant: 'outline', size: 'lg' } }}>Save changes</Button>
  ),
}

const plus = icons.plus
const arrow = icons.arrow
const trash = icons.trash

/** A leading icon renders in the shared icon slot, before the label. */
export const WithIcon: Story = {
  render: () => <Button icon={plus}>Add item</Button>,
}

/** A trailing icon renders after the label. */
export const WithEndIcon: Story = {
  render: () => (
    <Button endIcon={arrow} parts={{ button: { variant: 'outline' } }}>
      Continue
    </Button>
  ),
}

/** Without a label the button is square at every size; aria-label names it. */
export const IconOnly: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      {(['default', 'secondary', 'outline', 'ghost'] as const).map((variant) =>
        (['sm', 'default', 'lg'] as const).map((size) => (
          <Button
            key={`${variant}-${size}`}
            icon={trash}
            parts={{ button: { variant, size, 'aria-label': `Delete (${variant}, ${size})` } }}
          />
        )),
      )}
    </div>
  ),
  play: async ({ canvas }) => {
    const buttons = canvas.getAllByRole('button', { name: /^Delete/ })
    await expect(buttons).toHaveLength(12)
    for (const button of buttons) {
      const { width, height } = button.getBoundingClientRect()
      await expect(width).toBeCloseTo(height, 0)
    }
  },
}

/** Leading and trailing icons: the content is a ListItem, like Menu and Select rows. */
export const WithStartAndEndIcons: Story = {
  render: () => (
    <Button icon={icons.folder} endIcon={icons.caret} parts={{ button: { variant: 'outline' } }}>
      Projects
    </Button>
  ),
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: 'Projects' })
    await expect(button.querySelectorAll('.spark-list-item [data-slot="icon"]')).toHaveLength(2)
    // The ListItem block padding makes the button exactly one row tall, border included.
    const rowMin = getComputedStyle(button).getPropertyValue('--size-row-min')
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize)
    await expect(button.getBoundingClientRect().height).toBeCloseTo(parseFloat(rowMin) * rem, 0)
  },
}

export const DisabledWithIcon: Story = {
  render: () => (
    <Button icon={plus} parts={{ button: { disabled: true } }}>
      Add item
    </Button>
  ),
}

const compose = compositionStories(
  import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
  import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
)
export const ComposeParts: StoryObj = compose.parts
export const ComposeSlots: StoryObj = compose.slots
export const ComposeObject: StoryObj = compose.object
