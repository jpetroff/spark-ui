import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { compositionStories } from '@/docs/composition.tsx'
import { Tag } from './react.tsx'
import TopicFilter from './examples/slots.tsx'

const meta = { title: 'Components/Tag', component: Tag } satisfies Meta<typeof Tag>
export default meta
type Story = StoryObj<typeof Tag>
export const Default: Story = { args: { children: 'Design' } }
export const Highlighted: Story = { render: () => <Tag data-highlighted="">Design</Tag> }
export const LongLabel: Story = {
  render: () => (
    <div style={{ width: '10rem' }}>
      <Tag>Internationalization and localization</Tag>
    </div>
  ),
}
export const WithAction: Story = {
  render: () => <TopicFilter />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Remove Design' }))
    await expect(canvas.getByRole('button', { name: 'Add Design' })).toBeVisible()
  },
}
const compose = compositionStories(
  import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
  import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
)
export const ComposeParts: StoryObj = compose.parts
export const ComposeSlots: StoryObj = compose.slots
export const ComposeObject: StoryObj = compose.object
