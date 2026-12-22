import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { compositionStories } from '@/docs/composition.tsx'
import { StructuredList } from './react.tsx'
import Projects from './examples/object.tsx'

const meta = {
  title: 'Components/Structured List',
  component: StructuredList,
  parameters: { layout: 'padded' },
} satisfies Meta<typeof StructuredList>
export default meta
type Story = StoryObj<typeof StructuredList>

export const ProjectsAndActions: Story = {
  render: () => <Projects />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getAllByRole('listitem')).toHaveLength(3)
    await userEvent.click(canvas.getByRole('button', { name: 'Archive Design library' }))
    await expect(canvas.getByText('Archived')).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Restore Design library' }))
    await expect(canvas.getByText('Design systems')).toBeVisible()
  },
}

export const NarrowContainer: Story = {
  render: () => (
    <div style={{ maxInlineSize: '22rem' }}>
      <Projects />
    </div>
  ),
  play: async ({ canvas }) => {
    const row = canvas.getAllByRole('listitem')[0]
    const labels = row.querySelectorAll<HTMLElement>('[data-structured-list="label"]')
    await expect(labels[0].offsetWidth).toBeGreaterThan(1)
    await expect(labels[1].offsetTop).toBeGreaterThan(labels[0].offsetTop)
    await expect(labels[2].offsetWidth).toBeLessThanOrEqual(1)
    await expect(row.scrollWidth).toBeLessThanOrEqual(row.clientWidth)
  },
}
export const Headerless: Story = { render: () => <Projects showHeader={false} /> }
export const LongValues: Story = {
  render: () => (
    <StructuredList
      columns={[
        { key: 'name', label: 'Domain' },
        { key: 'description', label: 'Purpose' },
      ]}
      aria-label="Domains"
    >
      <StructuredList.Row>
        <StructuredList.Cell column="name">
          international-checkout-staging.us-east-1.example.com
        </StructuredList.Cell>
        <StructuredList.Cell column="description">
          Preview translated payment screens before publishing them to the production store.
        </StructuredList.Cell>
      </StructuredList.Row>
    </StructuredList>
  ),
}
export const Densities: Story = {
  render: () => (
    <>
      {['sm', 'default', 'lg'].map((density) => (
        <div key={density} data-density={density}>
          <Projects />
        </div>
      ))}
    </>
  ),
}
const compose = compositionStories(
  import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
  import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
)
export const ComposeParts: StoryObj = compose.parts
export const ComposeSlots: StoryObj = compose.slots
export const ComposeObject: StoryObj = compose.object
