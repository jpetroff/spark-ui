import type { Preview } from '@storybook/react-vite'
import { applyTheme, initialTheme, themes } from './themes.ts'
import './preview.css'

const preview: Preview = {
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    controls: { matchers: { color: /(background|color)$/i, date: /Date$/i } },
    a11y: { test: 'error' },
  },
  // With a single theme there is nothing to choose, so the toolbar stays hidden.
  globalTypes:
    themes.length > 1
      ? {
          theme: {
            description: 'Spark theme from packages/themes/src',
            toolbar: {
              title: 'Theme',
              icon: 'paintbrush',
              items: themes.map((name) => ({ value: name, title: name })),
              dynamicTitle: true,
            },
          },
        }
      : {},
  initialGlobals: { theme: initialTheme },
  // The loader applies the theme before the first render; the decorator follows toolbar changes.
  loaders: [({ globals }) => applyTheme(globals.theme)],
  decorators: [
    (Story, { globals }) => {
      void applyTheme(globals.theme)
      return Story()
    },
  ],
}

export default preview
