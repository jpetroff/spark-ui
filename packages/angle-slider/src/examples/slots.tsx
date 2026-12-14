import { IconWind } from '@tabler/icons-react'
import { AngleSlider } from '@/components/ui/angle-slider'
import { Field } from '@/components/ui/field'

export default function AngleSliderSlots() {
  return (
    <Field
      label={
        <>
          <IconWind aria-hidden="true" size="1em" /> Wind <small>(degrees from north)</small>
        </>
      }
    >
      <AngleSlider />
    </Field>
  )
}
