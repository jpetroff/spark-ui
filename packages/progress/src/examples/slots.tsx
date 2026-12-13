import { IconCloudUpload } from '@tabler/icons-react'
import { Progress } from '@/components/ui/progress'

export default function ProgressSlots() {
  return (
    <Progress
      label={
        <>
          <IconCloudUpload aria-hidden="true" size="1em" /> Syncing <em>Photos</em>
        </>
      }
      parts={{ root: { defaultValue: 40 } }}
    />
  )
}
