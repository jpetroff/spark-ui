import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { Avatar } from './react.tsx'
import { compositionStories } from '@/docs/composition.tsx'

const portrait =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#6b5b95"/><circle cx="32" cy="26" r="12" fill="#f3e9dc"/><rect x="14" y="42" width="36" height="22" rx="11" fill="#f3e9dc"/></svg>',
  )

const meta = {
  title: 'Components/Avatar',
  component: Avatar,
  args: { name: 'Ada Lovelace' },
} satisfies Meta<typeof Avatar>

export default meta
type Story = StoryObj<typeof meta>

/** Without an image the initials show. */
export const Initials: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByText('AL')).toBeVisible()
  },
}
export const WithImage: Story = {
  args: { src: portrait },
  play: async ({ canvas }) => {
    await expect(await canvas.findByRole('img', { name: 'Ada Lovelace' })).toBeVisible()
  },
}
/** A broken image keeps the fallback. */
export const BrokenImage: Story = { args: { src: '/missing-avatar.png' } }
export const CustomFallback: Story = { args: { name: 'Support team', fallback: '?' } }
export const Group: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: '0.5rem' }}>
      <Avatar {...args} />
      <Avatar name="Grace Hopper" />
      <Avatar name="Alan Turing" src={portrait} />
    </div>
  ),
}

const compose = compositionStories(
  import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
  import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
)
export const ComposeParts: StoryObj = compose.parts
export const ComposeSlots: StoryObj = compose.slots
export const ComposeObject: StoryObj = compose.object
