import { Tooltip } from '@/components/ui/tooltip'

export default function TooltipObject() {
  return (
    <Tooltip
      content="Last synced 2 minutes ago"
      children="Synced"
      showArrow={false}
      parts={{
        root: { openDelay: 0, positioning: { placement: 'bottom' } },
        content: { className: 'sync-tooltip' },
      }}
    />
  )
}
