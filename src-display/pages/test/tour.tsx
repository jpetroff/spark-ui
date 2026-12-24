import { useEffect } from 'react'
import { Button } from '@spark/button/react.tsx'
import { Tour, useTour } from '@spark/tour/react.tsx'
import { Case, TestPage } from '../test-page.tsx'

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

/**
 * A tour shows one step at a time. It opens on the tooltip step that points at a target;
 * the dialog step is one Back away.
 */
export default function TourTest() {
  const tour = useTour({ steps })
  useEffect(() => {
    // Start once on mount; the tour object changes with every step.
    tour.start('upload')
  }, [])
  return (
    <TestPage>
      <Case name="targets">
        <div style={{ display: 'flex', gap: '0.5rem', paddingBlockStart: '12rem' }}>
          <Button parts={{ button: { id: 'tour-upload', variant: 'secondary' } }}>Upload</Button>
          <Button parts={{ button: { id: 'tour-share', variant: 'secondary' } }}>Share</Button>
        </div>
      </Case>
      <Tour tour={tour} />
    </TestPage>
  )
}
