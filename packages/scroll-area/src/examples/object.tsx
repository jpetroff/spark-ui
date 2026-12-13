import { ScrollArea } from '@/components/ui/scroll-area'

export default function ScrollAreaObject() {
  return (
    <ScrollArea
      children={'Log line\n'.repeat(40)}
      parts={{
        root: { style: { blockSize: '8rem', whiteSpace: 'pre' } },
        viewport: { 'aria-label': 'Build log' },
        verticalThumb: { className: 'log-thumb' },
      }}
    />
  )
}
