import type { Meta, StoryObj } from '@storybook/react-vite'
import { Checkbox } from './react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { compositionStories } from '@/docs/composition.tsx'

const meta = {
  title: 'Components/Checkbox',
  component: Checkbox.Root,
  args: { defaultChecked: false, disabled: false, readOnly: false, invalid: false },
  render: (args) => (
    <Checkbox.Root {...args}>
      <Checkbox.Control>
        <Checkbox.Indicator aria-hidden="true">{icons.check}</Checkbox.Indicator>
        <Checkbox.Indicator indeterminate aria-hidden="true">
          {icons.minus}
        </Checkbox.Indicator>
      </Checkbox.Control>
      <Checkbox.Label>Accept terms and conditions</Checkbox.Label>
      <Checkbox.HiddenInput />
    </Checkbox.Root>
  ),
} satisfies Meta<typeof Checkbox.Root>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Checked: Story = { args: { defaultChecked: true } }
export const Indeterminate: Story = { args: { defaultChecked: 'indeterminate' } }
export const Disabled: Story = { args: { disabled: true } }
export const ReadOnly: Story = { args: { defaultChecked: true, readOnly: true } }
export const Invalid: Story = { args: { invalid: true } }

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
    <Checkbox
      label="Accept terms and conditions"
      indicator={icons.check}
      indeterminateIndicator={icons.minus}
      parts={{ root: args, control: { title: 'Customizable control' } }}
    />
  ),
}

const compose = compositionStories(
  import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
  import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
)
export const ComposeParts: StoryObj = compose.parts
export const ComposeSlots: StoryObj = compose.slots
export const ComposeObject: StoryObj = compose.object
