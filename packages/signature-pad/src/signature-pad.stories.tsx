import type { ComponentProps } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { SignaturePad } from './react.tsx'
import { Field } from '@spark/field/react.tsx'
import getStroke from 'perfect-freehand'
import { getSvgPathFromStroke } from './common/zag/signature-pad/get-svg-path.ts'
import { compositionStories } from '@/docs/composition.tsx'

/** A sample stroke drawn the way the machine draws one: a filled perfect-freehand outline. */
const sampleSignature = getSvgPathFromStroke(
  getStroke(
    Array.from({ length: 120 }, (_, i) => {
      const t = i / 119
      return [30 + t * 260, 100 - Math.sin(t * Math.PI * 3) * 35 * (1 - t * 0.4)]
    }),
    { size: 2, simulatePressure: false, thinning: 0.7, smoothing: 0.4, streamline: 0.6 },
  ),
)

/** The control sits in a Field, which labels it. `label` is the story's Field label. */
type StoryArgs = ComponentProps<typeof SignaturePad> & { label: string }

const meta = {
  title: 'Components/SignaturePad',
  component: SignaturePad,
  render: ({ label, ...args }) => (
    <Field label={label}>
      <SignaturePad {...args} />
    </Field>
  ),
  args: { label: 'Sign here' },
  decorators: [(Story) => <div style={{ inlineSize: '24rem' }}>{Story()}</div>],
} satisfies Meta<StoryArgs>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const WithSignature: Story = {
  args: {
    parts: {
      root: {
        defaultPaths: [sampleSignature],
      },
    },
  },
}
export const Disabled: Story = { args: { parts: { root: { disabled: true } } } }

const compose = compositionStories(
  import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
  import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
)
export const ComposeParts: StoryObj = compose.parts
export const ComposeSlots: StoryObj = compose.slots
export const ComposeObject: StoryObj = compose.object
