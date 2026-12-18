import { Skeleton } from '@/components/ui/skeleton'

export default function SkeletonSlots() {
  return <Skeleton count={4} icon label={<>Loading files…</>} />
}
