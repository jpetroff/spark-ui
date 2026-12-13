import { IconCheck, IconCreditCard, IconSelector, IconWallet } from '@tabler/icons-react'
import { Select } from '@/components/ui/select'

export default function SelectSlots() {
  return (
    <Select
      label={
        <>
          Payment method <small>(saved)</small>
        </>
      }
      icon={<IconWallet />}
      indicator={<IconSelector />}
      itemIndicator={<IconCheck />}
      items={[
        {
          value: 'visa',
          label: 'Visa ••4242',
          icon: <IconCreditCard />,
          description: 'Expires 08/28',
        },
        {
          value: 'amex',
          label: 'Amex ••0005',
          icon: <IconCreditCard />,
          description: 'Expires 01/27',
        },
      ]}
    />
  )
}
