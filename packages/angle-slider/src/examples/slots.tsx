import { IconWind } from '@tabler/icons-react'
import { AngleSlider } from '@/components/ui/angle-slider'

export default function AngleSliderSlots() {
  return (
    <AngleSlider
      label={
        <>
          <IconWind aria-hidden="true" size="1em" /> Wind <small>(degrees from north)</small>
        </>
      }
    />
  )
}
