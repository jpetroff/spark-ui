import { Collapsible } from '@/components/ui/collapsible'

export default function CollapsibleObject() {
  return (
    <Collapsible
      trigger="Show details"
      children="Order #1042 ships from Berlin on Monday."
      parts={{
        root: { defaultOpen: true, onOpenChange: ({ open }) => console.log(open) },
        content: { className: 'order-details' },
      }}
    />
  )
}
