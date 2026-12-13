import { IconVolume } from '@tabler/icons-react'
import { Slider } from '@/components/ui/slider'

export default function SliderSlots() {
  return (
    <Slider
      label={
        <>
          <IconVolume aria-hidden="true" size="1em" /> Volume
        </>
      }
      parts={{ root: { defaultValue: [60] } }}
    />
  )
}
