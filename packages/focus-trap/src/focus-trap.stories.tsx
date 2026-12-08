import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { FocusTrap } from './react.tsx'
import { Button } from '@spark/button/react.tsx'

function Demo() {
  const [trapped, setTrapped] = useState(false)
  return (
    <div style={{ display: 'grid', gap: '0.75rem', justifyItems: 'start' }}>
      <Button parts={{ button: { onClick: () => setTrapped(true) } }}>Trap focus</Button>
      <FocusTrap disabled={!trapped} style={{ display: 'flex', gap: '0.5rem' }}>
        <Button parts={{ button: { variant: 'secondary' } }}>First</Button>
        <Button parts={{ button: { variant: 'secondary' } }}>Second</Button>
        <Button parts={{ button: { variant: 'outline', onClick: () => setTrapped(false) } }}>
          Release
        </Button>
      </FocusTrap>
    </div>
  )
}

const meta = { title: 'Components/FocusTrap', component: Demo } satisfies Meta<typeof Demo>

export default meta
type Story = StoryObj<typeof meta>

/** While trapped, Tab cycles through the three buttons only. */
export const Default: Story = {}
