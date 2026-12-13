import { IconArrowLeft, IconArrowRight } from '@tabler/icons-react'
import { Field } from '@/components/ui/field'
import { Steps } from '@/components/ui/steps'

export default function StepsSlots() {
  return (
    <Steps
      items={[
        { title: 'Account', content: <Field label="Email" parts={{ input: { type: 'email' } }} /> },
        { title: 'Profile', description: 'Optional', content: <Field label="Display name" /> },
      ]}
      completed={
        <p>
          All set! <a href="#dashboard">Go to your dashboard</a>
        </p>
      }
      prevLabel={
        <>
          <IconArrowLeft aria-hidden="true" size="1em" /> Back
        </>
      }
      nextLabel={
        <>
          Next <IconArrowRight aria-hidden="true" size="1em" />
        </>
      }
    />
  )
}
