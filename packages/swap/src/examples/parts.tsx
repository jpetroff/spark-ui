import { useState } from 'react'
import { IconMoon, IconSun } from '@tabler/icons-react'
import { Swap } from '@/components/ui/swap'

export default function SwapParts() {
  const [dark, setDark] = useState(false)
  return (
    <button type="button" aria-pressed={dark} onClick={() => setDark(!dark)}>
      <Swap.Root swap={dark}>
        <Swap.Indicator type="on">
          <IconMoon aria-label="Dark theme" />
        </Swap.Indicator>
        <Swap.Indicator type="off">
          <IconSun aria-label="Light theme" />
        </Swap.Indicator>
      </Swap.Root>
    </button>
  )
}
