import type { Meta, StoryObj } from '@storybook/react-vite'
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

/** Resize the viewport to check the mesh crop and its bleed past the grid. */
export const LandingPage: Story = {}
