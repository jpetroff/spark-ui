import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { mount, unmount } from 'svelte'
import App from '../../src/App.svelte'
import styles from '../../src/styles.css?inline'

const meta = {
  parameters: { layout: 'fullscreen' },
  tags: ['!autodocs'],
  render: (_, { loaded }) => (
    <div
      style={loaded.docs ? { maxWidth: 744, margin: 'auto', padding: 32 } : undefined}
      ref={(target) => {
        if (!target) return
        // The site loads its own reset before Spark. Only docs need the full component theme.
        const theme = document.querySelector<HTMLStyleElement>('#spark-theme')
        if (theme && !loaded.docs) theme.media = 'not all'
        const sheet = document.createElement('style')
        sheet.textContent = styles
        document.head.prepend(sheet)
        const app = loaded.docs
          ? mount(loaded.docs.Markdown, { target, props: { source: loaded.docs.source } })
          : mount(App, { target })
        return () => {
          void unmount(app)
          sheet.remove()
          if (theme) theme.media = ''
        }
      }}
    />
  ),
} satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

/** Click the mesh to cycle palettes, or resize the viewport to check its crop. */
export const LandingPage: Story = {
  play: async ({ canvas, userEvent }) => {
    // The source of the light uses the same ON drawing as the closing mark.
    const brand = canvas.getByRole('link', { name: 'Spark UI' })
    const note = canvas.getByRole('region', { name: /Spark UI puts good design/ })
    const mark = brand.querySelector('svg path')
    await expect(mark).toHaveAttribute('d', note.querySelector('svg path')!.getAttribute('d')!)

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

/** Review the sticky navigation against the bright folds of the mesh. */
export const HeaderOverMesh: Story = {
  play: async ({ canvas }) => {
    const header = canvas.getByRole('banner')
    const mesh = canvas.getByRole('button', { name: /Change mesh palette/ })
    window.scrollBy(0, mesh.getBoundingClientRect().top)
    await expect(header.getBoundingClientRect().top).toBe(0)
    await expect(mesh.getBoundingClientRect().top).toBeLessThan(header.offsetHeight)
    await expect(canvas.getByRole('link', { name: 'Installation' })).toBeVisible()
  },
}

/** The install command follows the framework selected on the landing page. */
export const Installation: Story = {
  play: async ({ canvas, userEvent }) => {
    const original = canvas.getByRole('radio', { name: /^(React|Svelte)$/, checked: true })
    const section = canvas.getByRole('region', { name: 'Installation' })
    await expect(canvas.getByRole('link', { name: 'Installation' })).toHaveAttribute(
      'href',
      '/#installation',
    )
    section.scrollIntoView()
    const header = canvas.getByRole('banner').getBoundingClientRect()
    await expect(header.top).toBe(0)
    await expect(section.getBoundingClientRect().top).toBeGreaterThanOrEqual(header.bottom - 1)

    const components = canvas.getByRole('link', { name: 'All components' })
    await expect(components).toHaveAttribute('href', '/storybook')
    // The Storybook icon takes its size from the caller and its color from the link.
    const icon = components.querySelector('svg')!
    await expect(icon).toHaveAttribute('aria-hidden', 'true')
    await expect(icon.getBoundingClientRect()).toMatchObject({ width: 15, height: 18 })
    await expect(getComputedStyle(icon).fill).toBe(getComputedStyle(components).color)
    for (const name of ['Svelte', 'React']) {
      const radio = canvas.getByRole('radio', { name })
      await userEvent.click(radio)
      await expect(radio).toBeChecked()
      await expect(section.querySelector('[data-label="Component name"]')).toHaveTextContent(
        'button',
      )
      await expect(section.querySelector('[data-label="Framework"]')).toHaveTextContent(
        name.toLowerCase(),
      )
      await expect(section.querySelector('code')?.textContent).toBe(
        `npx shadcn@latest add https://spark.evgn.link/r/button-${name.toLowerCase()}.json`,
      )
    }
    await userEvent.click(original)
  },
}

/** Changing layout swaps the outer padding while all three examples keep the combo row. */
export const SemanticTokens: Story = {
  play: async ({ canvas, userEvent }) => {
    const section = canvas.getByRole('region', { name: 'Semantic tokens' })
    section.scrollIntoView()
    const narrow = canvas.getByRole('radio', { name: 'Narrow' })
    const wide = canvas.getByRole('radio', { name: 'Wide' })
    await expect(narrow).toBeChecked()
    await expect(section).toHaveTextContent('Projects')
    await userEvent.click(wide)
    await expect(section).toHaveTextContent('Top and bottom use --space-layout-minor')
    await userEvent.click(canvas.getByRole('radio', { name: 'Button' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Try narrow' }))
    await expect(narrow).toBeChecked()
    await userEvent.click(canvas.getByRole('radio', { name: 'Input' }))
    const input = canvas.getByRole('textbox', { name: 'Project name' })
    await userEvent.clear(input)
    await userEvent.type(input, 'Workspace')
    await userEvent.click(wide)
    await expect(input).toHaveValue('Workspace')
    await userEvent.click(canvas.getByRole('radio', { name: 'ListItem' }))
    await userEvent.click(narrow)
    await expect(section).toHaveTextContent('Top and bottom use --space-layout-major')
  },
}

/** Each lookup pairs a local CLI command with an excerpt from its result. */
export const AskTheReference: Story = {
  play: async ({ canvas, userEvent }) => {
    const section = canvas.getByRole('region', { name: 'AI ready' })
    section.scrollIntoView()
    await expect(section).toHaveTextContent('node .spark-ui/cli.mjs component dialog')
    await expect(canvas.getByRole('button', { name: 'Copy lookup command' })).toBeVisible()
    await userEvent.click(canvas.getByRole('radio', { name: 'Which props does it take?' }))
    await expect(section).toHaveTextContent('node .spark-ui/cli.mjs props dialog')
    await expect(section).toHaveTextContent('Dialog props')
    await userEvent.keyboard('{ArrowDown}')
    await expect(section).toHaveTextContent('node .spark-ui/cli.mjs guide pattern-dialog')
    await expect(section).toHaveTextContent('Resolve a decision and return to the task')
    await userEvent.click(canvas.getByRole('radio', { name: 'How do I use Dialog?' }))
    await expect(section).toHaveTextContent('Edit profile')
  },
}

/** Project rules and component docs are available in the same example directory. */
export const BrowseFiles: Story = {
  play: async ({ canvas, userEvent }) => {
    const section = canvas.getByRole('region', { name: 'AI ready' })
    section.scrollIntoView()
    await userEvent.click(canvas.getByRole('radio', { name: 'Browse files' }))
    await expect(section).toHaveTextContent('.spark-ui/project.md')
    await expect(section).toHaveTextContent('one default button per view')
    await userEvent.click(canvas.getByRole('radio', { name: 'components/dialog/README.md' }))
    await expect(section).toHaveTextContent('Edit profile')
    await userEvent.click(canvas.getByRole('radio', { name: 'components/dialog/props.md' }))
    await expect(section).toHaveTextContent('Dialog props')
    await userEvent.click(canvas.getByRole('radio', { name: 'guides/pattern-dialog.md' }))
    await expect(section).toHaveTextContent('Resolve a decision and return to the task')
    await userEvent.click(canvas.getByRole('radio', { name: 'project.md' }))
  },
}

/** The closing note directs contributors to the Spark UI repository. */
export const ProjectNote: Story = {
  play: async ({ canvas }) => {
    const section = canvas.getByRole('region', {
      name: 'Spark UI puts good design principles into practice.',
    })
    await expect(section).toHaveTextContent(
      'Components and themes, however, are still in active development',
    )
    section.scrollIntoView()
    const link = canvas.getByRole('link', { name: 'Contribute on GitHub' })
    await expect(section).toContainElement(link)
    await expect(link).toHaveAttribute('href', 'https://github.com/jpetroff/spark-ui')
  },
}

/** The docs authoring guide exercises the site's Markdown elements and live previews. */
export const Documentation: Story = {
  loaders: [
    async () => {
      const { default: Markdown } = await import('../../src/docs/Markdown.svelte')
      const { default: source } = await import('../../src/docs/content/writing.md?raw')
      return { docs: { Markdown, source } }
    },
  ],
  play: async ({ canvas, userEvent }) => {
    const note = canvas.getAllByRole('note')[0]!
    await expect(note).toHaveStyle({ borderRadius: '3px' })
    const summary = canvas.getByText('Why is this hidden?', { selector: 'summary' })
    const details = summary.closest('details')
    await userEvent.click(summary)
    await expect(details).toHaveAttribute('open')
    await userEvent.click(summary)
    await expect(details).not.toHaveAttribute('open')
  },
}
