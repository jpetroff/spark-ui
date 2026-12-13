import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { Tour, useTour } from './react.tsx'
import { Button } from '@spark/button/react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { compositionStories } from '@/docs/composition.tsx'

const steps = [
  {
    id: 'welcome',
    type: 'dialog' as const,
    title: 'Welcome to Spark',
    description: 'A quick look at the main actions.',
    actions: [{ label: 'Start', action: 'next' as const }],
  },
  {
    id: 'upload',
    type: 'tooltip' as const,
    title: 'Upload files',
    description: 'Add files to the current project.',
    target: () => document.querySelector<HTMLElement>('#tour-upload'),
    actions: [
      { label: 'Back', action: 'prev' as const },
      { label: 'Next', action: 'next' as const },
    ],
  },
  {
    id: 'share',
    type: 'tooltip' as const,
    title: 'Share',
    description: 'Invite people to collaborate.',
    target: () => document.querySelector<HTMLElement>('#tour-share'),
    actions: [
      { label: 'Back', action: 'prev' as const },
      { label: 'Done', action: 'dismiss' as const },
    ],
  },
]

function TourDemo() {
  const tour = useTour({ steps })
  return (
    <div style={{ display: 'grid', gap: '1rem', justifyItems: 'start' }}>
      <Button parts={{ button: { onClick: () => tour.start() } }}>Start tour</Button>
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <Button parts={{ button: { id: 'tour-upload', variant: 'secondary' } }}>Upload</Button>
        <Button parts={{ button: { id: 'tour-share', variant: 'secondary' } }}>Share</Button>
      </div>
      <Tour tour={tour} closeIcon={icons.close} />
    </div>
  )
}

const meta = {
  title: 'Components/Tour',
  component: TourDemo,
} satisfies Meta<typeof TourDemo>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Start tour' }))
    await expect(await canvas.findByText('Welcome to Spark')).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Start' }))
    await expect(await canvas.findByText('Upload files')).toBeVisible()
  },
}

const compose = compositionStories(
  import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
  import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
)
export const ComposeParts: StoryObj = compose.parts
export const ComposeSlots: StoryObj = compose.slots
export const ComposeObject: StoryObj = compose.object
