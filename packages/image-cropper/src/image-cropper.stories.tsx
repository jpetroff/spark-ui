import type { Meta, StoryObj } from '@storybook/react-vite'
import { ImageCropper } from './react.tsx'
import { compositionStories } from '@/docs/composition.tsx'

const photo =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400"><defs><linearGradient id="s" x2="0" y2="1"><stop offset="0" stop-color="#3c6db0"/><stop offset="1" stop-color="#f2b880"/></linearGradient></defs><rect width="640" height="400" fill="url(#s)"/><path d="M0 300 L160 170 L280 260 L420 120 L640 300 V400 H0 Z" fill="#2d3b4f"/><circle cx="500" cy="90" r="36" fill="#fff3d1"/></svg>',
  )

const meta = {
  title: 'Components/ImageCropper',
  component: ImageCropper,
  args: { src: photo, alt: 'Mountains at sunset' },
  decorators: [(Story) => <div style={{ inlineSize: '28rem' }}>{Story()}</div>],
} satisfies Meta<typeof ImageCropper>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Square: Story = { args: { parts: { root: { aspectRatio: 1 } } } }
export const Circle: Story = { args: { parts: { root: { aspectRatio: 1, cropShape: 'circle' } } } }
export const NoGrid: Story = { args: { showGrid: false } }

const compose = compositionStories(
  import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
  import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
)
export const ComposeParts: StoryObj = compose.parts
export const ComposeObject: StoryObj = compose.object
