import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { Carousel } from './react.tsx'
import { compositionStories } from '@/docs/composition.tsx'

const colors = ['#5b6ee1', '#e15b8a', '#3aa881', '#d8a03a', '#8a5be1']
const slide = (color: string, index: number) =>
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 270"><rect width="480" height="270" fill="${color}"/><text x="240" y="150" font-family="sans-serif" font-size="48" fill="white" text-anchor="middle">Slide ${index + 1}</text></svg>`,
  )
const slides = colors.map((color, index) => (
  <img
    key={color}
    src={slide(color, index)}
    alt={`Slide ${index + 1} of ${colors.length}`}
    width={480}
    height={270}
  />
))

const meta = {
  title: 'Components/Carousel',
  component: Carousel,
  args: { slides },
  decorators: [(Story) => <div style={{ inlineSize: '36rem' }}>{Story()}</div>],
} satisfies Meta<typeof Carousel>

export default meta
type Story = StoryObj<typeof meta>

/** Previous and next are icon-only Buttons (variant="outline"); they take every Button change. */
export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const prev = canvas.getByRole('button', { name: 'Previous slide' })
    await expect(prev).toHaveClass('spark-button', 'spark-button-outline')
    await expect(prev).toHaveAttribute('data-part', 'prev-trigger')
    await expect(prev).toBeDisabled()
    await userEvent.click(canvas.getByRole('button', { name: 'Next slide' }))
    await expect(prev).toBeEnabled()
  },
}
export const Loop: Story = { args: { parts: { root: { loop: true } } } }
export const TwoPerPage: Story = {
  args: { parts: { root: { slidesPerPage: 2, spacing: '0.5rem' } } },
}
export const Autoplay: Story = {
  args: { parts: { root: { loop: true, autoplay: { delay: 2500 } } } },
}

const compose = compositionStories(
  import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
  import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
)
export const ComposeParts: StoryObj = compose.parts
export const ComposeSlots: StoryObj = compose.slots
export const ComposeObject: StoryObj = compose.object
