/*
 * Storybook chrome theme: the sidebar, toolbar and addon panels (manager.ts) and the docs
 * pages (preview.ts). Spark ships dark-only themes, so the chrome is dark too and matches
 * the default theme's planes and text from packages/themes/src/default.
 *
 * Storybook paints its chrome outside the Spark CSS, so these are literal colors. Keep them
 * in step with packages/themes/src/default/colors.css (the token each one follows is noted).
 */
import { create } from 'storybook/theming'

const stone = {
  25: '#f5f4f3', // text-primary
  175: '#cac4bf', // text-secondary
  375: '#8b837d', // text-disabled
  650: '#3f3b38',
  725: '#2e2b29', // background-layer-3
  775: '#242220', // background-layer-2
  825: '#1c1a18', // background-layer-1
  900: '#11100f', // background-layer-0
}
const primary = {
  125: '#d1d6ea', // text-link, outline-focus
  425: '#6673bf',
}

export const sparkTheme = create({
  base: 'dark',

  brandTitle: 'Spark UI',
  brandTarget: '_self',

  colorPrimary: primary[125],
  colorSecondary: primary[425],

  // Planes: content is the docs page and the canvas, app is the sidebar.
  appBg: stone[825],
  appContentBg: stone[900],
  appPreviewBg: stone[900],
  appHoverBg: stone[725],
  appBorderColor: stone[650],
  appBorderRadius: 6,

  fontBase: "'PT Root UI', 'PT Root UI Static', ui-sans-serif, system-ui, sans-serif",
  fontCode: "'Roboto Mono', ui-monospace, monospace",

  textColor: stone[25],
  textInverseColor: stone[900],
  textMutedColor: stone[175],

  barBg: stone[825],
  barTextColor: stone[175],
  barHoverColor: primary[125],
  barSelectedColor: primary[125],

  buttonBg: stone[775],
  buttonBorder: stone[650],
  booleanBg: stone[775],
  booleanSelectedBg: stone[650],

  inputBg: stone[775],
  inputBorder: stone[650],
  inputTextColor: stone[25],
  inputBorderRadius: 4,
})

/** Backgrounds toolbar options: the Spark planes, read from the active theme's tokens. */
export const sparkBackgrounds = {
  'layer-0': { name: 'Layer 0 (page)', value: 'var(--color-background-layer-0)' },
  'layer-1': { name: 'Layer 1', value: 'var(--color-background-layer-1)' },
  'layer-2': { name: 'Layer 2', value: 'var(--color-background-layer-2)' },
  'layer-3': { name: 'Layer 3 (overlay)', value: 'var(--color-background-layer-3)' },
}
