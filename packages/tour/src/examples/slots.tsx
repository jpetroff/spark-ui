import { IconX } from '@tabler/icons-react'
import { Button } from '@/components/ui/button'
import { Tour, useTour } from '@/components/ui/tour'

export default function TourSlots() {
  const tour = useTour({
    steps: [
      {
        id: 'intro',
        type: 'dialog',
        title: 'What’s new',
        description: 'Dark mode is here.',
        actions: [{ label: 'Got it', action: 'dismiss' }],
      },
    ],
  })
  return (
    <>
      <Button parts={{ button: { onClick: () => tour.start() } }}>What’s new</Button>
      <Tour tour={tour} closeIcon={<IconX />} />
    </>
  )
}
