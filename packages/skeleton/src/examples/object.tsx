import { Skeleton } from '@/components/ui/skeleton'

export default function SkeletonObject() {
  return (
    <Skeleton
      count={3}
      label="Loading results"
      parts={{ item: { className: 'result-row', width: '60%' } }}
    />
  )
}
