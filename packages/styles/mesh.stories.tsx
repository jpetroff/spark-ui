import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { mount, unmount } from 'svelte'
import App from '../../src/App.svelte'
import styles from '../../src/styles.css?inline'

const meta = {
  parameters: { layout: 'fullscreen' },
  tags: ['!autodocs'],
  render: () => (
    <>
      <style>{styles}</style>
      <div
        ref={(target) => {
          if (!target) return
          const app = mount(App, { target })
          return () => void unmount(app)
        }}
      />
    </>
  ),
} satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

/** Click the mesh to cycle palettes, or resize the viewport to check its crop. */
export const LandingPage: Story = {
  play: async ({ canvas, userEvent }) => {
    const mesh = canvas.getByRole('button', { name: /Change mesh palette/ })
    await expect(mesh).toHaveAccessibleName(/Periwinkle/)
    await userEvent.click(mesh)
    await expect(mesh).toHaveAccessibleName(/Honey/)
    await userEvent.keyboard('{Enter}')
    await expect(mesh).toHaveAccessibleName(/Apricot/)
    await userEvent.keyboard(' ')
    await expect(mesh).toHaveAccessibleName(/Periwinkle/)
  },
}
