import { useId, useState, type CSSProperties, type ReactNode } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { resolveTheme } from '../../.storybook/themes.ts'
import { expect, waitFor } from 'storybook/test'
import { Button } from '@spark/button/react.tsx'
import { Checkbox } from '@spark/checkbox/react.tsx'
import { Field } from '@spark/field/react.tsx'
import { Input } from '@spark/input/react.tsx'
import { SegmentGroup } from '@spark/segment-group/react.tsx'
import { Select } from '@spark/select/react.tsx'
import { Slider } from '@spark/slider/react.tsx'
import { Switch } from '@spark/switch/react.tsx'
import { Tabs } from '@spark/tabs/react.tsx'
import './semantic-tokens.css'

const densities = ['sm', 'default', 'lg'] as const
type Density = (typeof densities)[number]
type Token = readonly [name: string, description: string]
type TokenTable = { title?: string; tokens: Token[] }

// tokens.css of every theme in packages/themes/src, keyed by theme name. The page shows the
// theme selected in the Storybook toolbar.
const tokenSources = Object.fromEntries(
  Object.entries(
    import.meta.glob<string>('../themes/src/*/tokens.css', {
      query: '?raw',
      import: 'default',
      eager: true,
    }),
  ).map(([path, source]) => [path.split('/').at(-2)!, source]),
)

type ThemeValues = {
  theme: string
  source: string
  base: Map<string, string>
  profiles: Record<Density, Map<string, string>>
  names: Set<string>
}

// Read the first root and the explicit density rules, never the later media or layer overrides.
function readTheme(theme: string): ThemeValues {
  const source = tokenSources[theme]
  if (source === undefined) throw new Error(`Semantic tokens: unknown theme ${theme}`)
  const rules = Array.from(
    source.matchAll(/(?:^|\n)\s*(:root|:where\([^{}]+\))\s*\{([^{}]*)\}/g),
    ([, selector, body]) => ({ selector, body }),
  )
  const declarations = (selector: string) => {
    const rule = rules.find((rule) => rule.selector === selector)
    if (!rule) throw new Error(`Semantic tokens (${theme}): missing rule ${selector}`)
    return new Map(
      Array.from(rule.body.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g), ([, name, value]) => [
        name,
        value.replace(/\s+/g, ' ').trim(),
      ]),
    )
  }
  const profiles = Object.fromEntries(
    densities.map((density) => {
      const rule = rules.find(({ selector }) => selector.includes(`[data-density='${density}']`))
      if (!rule) throw new Error(`Semantic tokens (${theme}): missing density ${density}`)
      return [density, declarations(rule.selector)]
    }),
  ) as Record<Density, Map<string, string>>
  return {
    theme,
    source,
    base: declarations(':root'),
    profiles,
    names: new Set(Array.from(source.matchAll(/(--[\w-]+)\s*:/g), ([, name]) => name)),
  }
}

const themeValues = new Map<string, ThemeValues>()
function valuesFor(theme: string) {
  if (!themeValues.has(theme)) themeValues.set(theme, readTheme(theme))
  return themeValues.get(theme)!
}

const sizing: TokenTable[] = [
  {
    tokens: [
      ['--size-row-min', 'Minimum height of a control or interactive row.'],
      ['--size-icon', 'Standard inline icon dimensions.'],
      ['--size-indicator', 'Radio and switch indicator dimensions.'],
      [
        '--size-checkmark-shrink',
        'How much smaller the checkbox box is than the icon it replaces.',
      ],
      ['--size-border', 'Standard border thickness.'],
      ['--size-track', 'Thickness of a slider, progress or steps track.'],
      ['--size-tab-indicator', 'Thickness of a tab underline and of Tabs.Indicator.'],
    ],
  },
]
const spacing: TokenTable[] = [
  {
    tokens: [
      ['--space-unit', 'Base unit used to build spacing calculations.'],
      ['--space-row-inline', 'Horizontal padding inside controls and rows.'],
      [
        '--space-field-end',
        'End padding of a field box: the column of its trailing icon, caret or inline button.',
      ],
      [
        '--space-row-block',
        'Vertical padding of a list row: (row height − control line height) / 2.',
      ],
      ['--space-content-gap', 'Gap between related inline content, such as an icon and label.'],
      ['--space-stack-gap', 'Gap between items in a vertical stack.'],
      ['--space-panel-inset', 'Padding inside panels and containers.'],
      ['--space-section-gap', 'Separation between larger content sections.'],
      ['--space-field-gap', 'Gap between a field label, control, and supporting text.'],
      ['--space-list-inset', 'Inset around items inside a list.'],
      ['--space-tree-indent', 'Indentation for each nested tree level.'],
      [
        '--space-layout-major',
        'Long padding step of a data-layout box, about half the row height.',
      ],
      [
        '--space-layout-minor',
        'Short padding step of a data-layout box, about a quarter of the row height.',
      ],
    ],
  },
]
const focus: TokenTable[] = [
  {
    tokens: [
      [
        '--size-focus-ring-quiet',
        'Default focus outline thickness of a part without a hover look.',
      ],
      ['--space-focus-offset-quiet', 'Distance between such a part and its default outline.'],
      ['--size-focus-ring', 'Full focus outline thickness, where data-spark-focus="ring" opts in.'],
      ['--space-focus-offset', 'Distance between a control and its full focus outline.'],
    ],
  },
]
const colors: TokenTable[] = [
  {
    title: 'Surfaces',
    tokens: [
      ['--color-background-layer-0', 'Base application surface.'],
      ['--color-background-layer-1', 'First distinct surface above the base.'],
      ['--color-background-layer-2', 'Second distinct surface above the base.'],
      ['--color-background-layer-3', 'Third distinct surface above the base.'],
      ['--color-background-surface', 'Current surface; follows the nearest explicit layer scope.'],
      ['--color-background-scrim', 'Translucent backdrop behind an overlay.'],
    ],
  },
  {
    title: 'Foregrounds',
    tokens: [
      ['--color-text-primary', 'Primary text and headings.'],
      ['--color-text-secondary', 'Supporting text and descriptions.'],
      ['--color-text-placeholder', 'Placeholder text inside an empty field.'],
      ['--color-text-on-strong', 'Text on solid action fills.'],
      ['--color-text-disabled', 'Text in disabled controls.'],
      ['--color-text-link', 'Default link text.'],
      ['--color-text-link-hover', 'Link text on hover.'],
      ['--color-text-link-pressed', 'Link text while pressed, such as an inline Button label.'],
      ['--color-icon-default', 'Standard interface icons.'],
      ['--color-icon-hover', 'Icon of an inline icon-only Button on hover.'],
      ['--color-icon-pressed', 'Icon of an inline icon-only Button while pressed.'],
      ['--color-icon-muted', 'Lower-emphasis interface icons.'],
      ['--color-icon-rating', 'Filled rating icons, such as stars up to the chosen value.'],
      ['--color-icon-on-strong', 'Icons on solid action fills.'],
      ['--color-icon-disabled', 'Icons in disabled controls.'],
    ],
  },
  {
    title: 'Borders and focus',
    tokens: [
      ['--color-border-divider', 'Subtle separators between content regions.'],
      ['--color-border-control', 'Visible edge identifying an interactive control.'],
      ['--color-border-control-hover', 'Edge of an interactive control on hover.'],
      ['--color-border-selected', 'Border of a selected control or item.'],
      ['--color-border-disabled', 'Border of a disabled control.'],
      ['--color-outline-focus', 'Keyboard focus outline on standard surfaces.'],
      ['--color-outline-focus-on-strong', 'Keyboard focus outline on solid action fills.'],
    ],
  },
  {
    title: 'Interaction fills',
    tokens: [
      ['--color-background-neutral', 'Subtle default fill for neutral controls.'],
      ['--color-background-neutral-hover', 'Neutral control fill on hover.'],
      ['--color-background-neutral-pressed', 'Neutral control fill while pressed.'],
      ['--color-background-field', 'Default input and field fill.'],
      ['--color-background-field-hover', 'Input and field fill on hover.'],
      ['--color-background-selected', 'Default fill of a selected item.'],
      ['--color-background-selected-hover', 'Selected item fill on hover.'],
      ['--color-background-selected-pressed', 'Selected item fill while pressed.'],
      ['--color-background-disabled', 'Fill of a disabled control.'],
      ['--color-background-action', 'Solid primary action fill.'],
      ['--color-background-action-hover', 'Primary action fill on hover.'],
      ['--color-background-action-pressed', 'Primary action fill while pressed.'],
      ['--color-background-track', 'Groove of a slider or progress track.'],
      [
        '--color-background-range',
        'Filled part of a track up to the current value, and its thumb.',
      ],
    ],
  },
  {
    title: 'Loading',
    tokens: [
      [
        '--color-background-skeleton',
        'Fill of a skeleton placeholder standing in for content that has not arrived.',
      ],
      ['--color-skeleton-shimmer', 'Light band that sweeps across a waiting placeholder.'],
    ],
  },
  {
    title: 'Segmented controls',
    tokens: [
      ['--color-background-segmented', 'Track of a SegmentGroup or ToggleGroup.'],
      ['--color-background-segmented-item', 'Fill of a segmented item that is off.'],
      ['--color-text-segmented-item', 'Text and icons of a segmented item that is off.'],
      ['--color-background-segmented-item-hover', 'Fill of an off segmented item on hover.'],
      ['--color-text-segmented-item-hover', 'Text and icons of an off segmented item on hover.'],
      ['--color-background-segmented-item-on', 'Fill of a checked segment or pressed toggle.'],
      ['--color-text-segmented-item-on', 'Text and icons of a checked segment or pressed toggle.'],
    ],
  },
  {
    title: 'Tabs',
    tokens: [
      ['--color-border-tab-list', 'Line along the side of a tab list that faces the panels.'],
      ['--color-background-tab', 'Fill of a tab that is not selected.'],
      ['--color-text-tab', 'Text and icons of a tab that is not selected.'],
      ['--color-border-tab', 'Underline of a tab that is not selected.'],
      ['--color-background-tab-hover', 'Fill of an unselected tab on hover.'],
      ['--color-text-tab-hover', 'Text and icons of an unselected tab on hover.'],
      ['--color-border-tab-hover', 'Underline of an unselected tab on hover.'],
      ['--color-background-tab-selected', 'Fill of the selected tab.'],
      ['--color-text-tab-selected', 'Text and icons of the selected tab.'],
      ['--color-border-tab-selected', 'Underline of the selected tab; the primary action fill.'],
    ],
  },
  {
    title: 'JSON syntax',
    tokens: [
      ['--color-json-foreground', 'Braces, and any JSON text without a more specific color.'],
      ['--color-json-key', 'Property names in a JSON tree.'],
      ['--color-json-string', 'String values and errors.'],
      ['--color-json-number', 'Number and date values.'],
      ['--color-json-boolean', 'Boolean values and functions.'],
      ['--color-json-accent', 'Regular expressions and constructor names.'],
      ['--color-json-muted', 'Null and undefined values, colons and collapsed previews.'],
    ],
  },
  {
    title: 'Feedback',
    tokens: (['info', 'success', 'warning', 'danger'] as const).flatMap(
      (status) =>
        [
          [`--color-text-${status}`, `Text conveying ${status} feedback.`],
          [`--color-icon-${status}`, `Icon accompanying ${status} feedback.`],
          [`--color-border-${status}`, `Border around ${status} feedback.`],
          [`--color-background-${status}`, `Tinted surface behind ${status} feedback.`],
        ] as Token[],
    ),
  },
]
const typography: TokenTable[] = [
  {
    tokens: [
      ['--font-family-ui', 'Font stack for interface text.'],
      ['--font-family-mono', 'Font stack for code and JSON.'],
      ['--font-size-caption', 'Small supporting text and captions.'],
      ['--line-height-caption', 'Line height paired with the caption size.'],
      ['--font-size-body', 'Running text; every density scope starts at this size.'],
      ['--line-height-body', 'Line height paired with the body size.'],
      ...([1, 2, 3, 4, 5, 6] as const).flatMap(
        (level) =>
          [
            [`--font-size-heading-${level}`, `Size of h${level} and .spark-text-h${level}.`],
            [`--line-height-heading-${level}`, `Line height paired with the h${level} size.`],
          ] as Token[],
      ),
      ['--font-size-control', 'Text size inside controls.'],
      ['--line-height-control', 'Line height inside controls.'],
      ['--font-size-description', 'Second line of a list row and its shortcut chip.'],
      ['--line-height-description', 'Line height paired with the description text size.'],
      ['--font-size-title', 'Section and panel title size.'],
      ['--font-weight-label', 'Emphasis for labels and button text.'],
      ['--font-weight-title', 'Emphasis for titles and headings.'],
      ['--font-weight-body', 'Weight of running text.'],
      ['--font-weight-strong', 'Weight of strong, b and dt in running text.'],
      ['--letter-spacing-heading', 'Tracking of the two largest heading steps.'],
      ['--letter-spacing-caps', 'Tracking of short uppercase labels.'],
    ],
  },
]
const radii: TokenTable[] = [
  {
    tokens: [
      ['--radius-control', 'Corner radius of buttons, inputs, and indicators.'],
      ['--radius-overlay', 'Corner radius of overlay panels.'],
      ['--radius-pill', 'Fully rounded corners for pill shapes.'],
    ],
  },
]
const elevation: TokenTable[] = [
  {
    tokens: [
      ['--shadow-overlay', 'Shadow separating an overlay panel from its backdrop.'],
      ['--blur-surface', 'Backdrop blur of a translucent surface, such as a sticky header.'],
    ],
  },
]
const motion: TokenTable[] = [
  {
    tokens: [
      [
        '--duration-interaction',
        'Duration of control transitions; becomes 0ms for reduced motion.',
      ],
      ['--ease-interaction', 'Easing curve for control transitions.'],
      [
        '--duration-overlay',
        'Duration of a panel sliding in or out from an edge; becomes 0ms for reduced motion.',
      ],
      ['--ease-overlay', 'Easing curve of a panel sliding in or out.'],
      ['--duration-popup', 'Time for a popup or dialog to appear.'],
      ['--duration-popup-exit', 'Time for a popup or dialog to close.'],
      ['--duration-disclosure', 'Time for a section or tree branch to expand.'],
      ['--duration-disclosure-exit', 'Time for a section or tree branch to collapse.'],
      ['--duration-toast', 'Time for a toast to arrive and the stack to make room.'],
      ['--duration-toast-exit', 'Time for a toast to leave the stack.'],
      ['--ease-enter', 'Easing for opening panels, expanding sections and arriving toasts.'],
      ['--ease-exit', 'Easing for closing panels, collapsing sections and departing toasts.'],
      ['--motion-popup-scale', 'Initial popup scale. Reduced motion keeps the full size.'],
      [
        '--duration-shimmer',
        'One loading shimmer cycle; reduced motion pulses in place on the same beat.',
      ],
      ['--ease-shimmer', 'Pace of the shimmer band train; linear so bands never stall.'],
    ],
  },
]

const documented = [sizing, spacing, focus, colors, typography, radii, elevation, motion].flatMap(
  (tables) => tables.flatMap(({ tokens }) => tokens),
)
const catalogNames = documented.map(([name]) => name)

// The catalog describes the retro theme. Fail visibly if its source or the catalog changes
// without updating its counterpart; other themes may omit or add tokens and only show the gap.
const { names: sourceNames, base, profiles } = valuesFor('retro')
const missing = [...sourceNames].filter((name) => !catalogNames.includes(name))
const invalid = documented.filter(
  ([name, description], index) =>
    !sourceNames.has(name) ||
    !description.trim() ||
    catalogNames.indexOf(name) !== index ||
    (profiles.default.has(name)
      ? densities.some((density) => !profiles[density].has(name))
      : !base.has(name)),
)
if (missing.length || invalid.length) {
  throw new Error(
    `Semantic token catalog mismatch: ${[...missing, ...invalid.map(([name]) => name)].join(', ')}`,
  )
}

function Icon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M12 5v14M5 12h14" />
    </svg>
  )
}

function DensityExamples({ children }: { children: (density: Density) => ReactNode }) {
  return (
    <div className="semantic-tokens-densities">
      {densities.map((density) => (
        <div key={density} data-density={density}>
          <p className="semantic-tokens-caption">{density}</p>
          {children(density)}
        </div>
      ))}
    </div>
  )
}

function SizingDemo() {
  return (
    <>
      <DensityExamples>
        {() => (
          <div className="semantic-tokens-stack">
            <Button icon={<Icon />}>Add item</Button>
            <Checkbox parts={{ root: { defaultChecked: true } }}>Selected item</Checkbox>
          </div>
        )}
      </DensityExamples>
      <div className="semantic-tokens-row">
        <span className="semantic-tokens-border-example">Standard border</span>
        <span className="semantic-tokens-focus-example">Focus ring geometry</span>
      </div>
    </>
  )
}

function SpacingDemo() {
  return (
    <DensityExamples>
      {() => (
        <div className="semantic-tokens-spacing-panel">
          <div className="semantic-tokens-stack">
            <Field.Root>
              <Field.Label>Project name</Field.Label>
              <Field.Input placeholder="My project" />
              <Field.HelperText>Label, control, and helper gap.</Field.HelperText>
            </Field.Root>
            <Button variant="secondary" icon={<Icon />}>
              Create
            </Button>
          </div>
          <div className="semantic-tokens-list">
            <div className="semantic-tokens-list-row">Project</div>
            <div className="semantic-tokens-tree">
              <div className="semantic-tokens-list-row">Nested item</div>
            </div>
          </div>
        </div>
      )}
    </DensityExamples>
  )
}

function FocusSample() {
  return (
    <div className="semantic-tokens-stack">
      <div className="semantic-tokens-row">
        <Button.Root>Save</Button.Root>
        <Button.Root variant="secondary">Cancel</Button.Root>
        <Button.Root variant="ghost">More</Button.Root>
      </div>
      <Tabs
        label="Sections"
        items={[
          { value: 'overview', label: 'Overview', content: 'Your project at a glance.' },
          { value: 'settings', label: 'Settings', content: 'Manage your project settings.' },
        ]}
        parts={{ root: { defaultValue: 'overview' } }}
      />
      <Checkbox>Remember me</Checkbox>
      <Switch>Email notifications</Switch>
      <Field.Root>
        <Field.Label>Project name</Field.Label>
        <Field.Input placeholder="My project" />
      </Field.Root>
      <Field label="Volume">
        <Slider parts={{ root: { defaultValue: [40] } }} />
      </Field>
    </div>
  )
}

/* Keyboard focus, side by side: the default, where a part with a hover look shows that look
   and a part without one (Slider) the quiet ring, and a region with the full ring opted in. */
function FocusDemo() {
  return (
    <div className="semantic-tokens-stack">
      <p className="semantic-tokens-caption">
        Press Tab to move through both columns. Hover a part to compare.
      </p>
      <div className="semantic-tokens-focus-columns">
        <section aria-label="Default focus">
          <p className="semantic-tokens-caption">Default: hover look, quiet ring</p>
          <FocusSample />
        </section>
        <section aria-label="Full focus ring" data-spark-focus="ring">
          <p className="semantic-tokens-caption">
            <code>data-spark-focus="ring"</code>: hover look and full ring
          </p>
          <FocusSample />
        </section>
      </div>
    </div>
  )
}

function ColorsDemo() {
  return (
    <div className="semantic-tokens-stack">
      <div className="semantic-tokens-row">
        {(['0', '1', '2', '3'] as const).map((layer) => (
          <div className="semantic-tokens-surface" data-spark-layer={layer} key={layer}>
            <span>Layer {layer}</span>
          </div>
        ))}
      </div>
      <div className="semantic-tokens-row">
        <Button.Root>Action</Button.Root>
        <Button.Root variant="secondary">Neutral</Button.Root>
        <Button.Root variant="outline">Control border</Button.Root>
        <Button.Root disabled>Disabled</Button.Root>
        <a href="#semantic-tokens-colors">Link</a>
        <span className="semantic-tokens-focus-example">Focus outline</span>
      </div>
      <div className="semantic-tokens-row">
        <span>Primary text</span>
        <span className="semantic-tokens-secondary">Secondary text</span>
        {(['info', 'success', 'warning', 'danger'] as const).map((status) => (
          <span
            className="semantic-tokens-feedback"
            key={status}
            style={{
              color: `var(--color-text-${status})`,
              backgroundColor: `var(--color-background-${status})`,
              borderColor: `var(--color-border-${status})`,
            }}
          >
            <span style={{ color: `var(--color-icon-${status})` }} aria-hidden="true">
              ●
            </span>
            {status}
          </span>
        ))}
      </div>
    </div>
  )
}

function TypographyDemo() {
  return (
    <DensityExamples>
      {() => (
        <div className="semantic-tokens-type-sample">
          <p className="semantic-tokens-type-title">Panel title</p>
          <p className="semantic-tokens-type-label">Control label</p>
          <p>Control text and line height</p>
          <p className="semantic-tokens-caption">Caption and supporting text</p>
        </div>
      )}
    </DensityExamples>
  )
}

function RadiiDemo() {
  return (
    <div className="semantic-tokens-row">
      {['control', 'overlay', 'pill'].map((radius) => (
        <div
          className="semantic-tokens-radius"
          key={radius}
          style={{ borderRadius: `var(--radius-${radius})` }}
        >
          <span>{radius}</span>
        </div>
      ))}
    </div>
  )
}

function ElevationDemo() {
  return (
    <div className="semantic-tokens-elevation">
      <div className="semantic-tokens-elevation-panel" data-spark-layer="2">
        <div className="semantic-tokens-stack">
          <strong>Overlay panel</strong>
          <span>Shadow above a scrim.</span>
        </div>
      </div>
    </div>
  )
}

function MotionDemo() {
  return (
    <div className="semantic-tokens-row">
      <Button.Root variant="secondary" className="semantic-tokens-motion">
        Hover or focus me
      </Button.Root>
      <span>Interaction duration and easing. Respects reduced motion.</span>
    </div>
  )
}

function NotSet() {
  return <span className="semantic-tokens-unset">not set</span>
}

function TokenRows({ tokens, values }: { tokens: Token[]; values: ThemeValues }) {
  const { base, profiles } = values
  const invariant = tokens.filter(([name]) => !profiles.default.has(name))
  const varying = tokens.filter(([name]) => profiles.default.has(name))
  return (
    <>
      {[invariant, varying]
        .filter((rows) => rows.length > 0)
        .map((rows) => {
          const densityDependent = profiles.default.has(rows[0][0])
          return (
            <div
              className="semantic-tokens-table-scroll"
              key={densityDependent ? 'density' : 'base'}
              tabIndex={0}
              role="region"
              aria-label={densityDependent ? 'Density-dependent token values' : 'Token values'}
            >
              <table>
                <thead>
                  <tr>
                    <th scope="col">Token</th>
                    {densityDependent ? (
                      densities.map((density) => (
                        <th scope="col" key={density}>
                          {density}
                        </th>
                      ))
                    ) : (
                      <th scope="col">Value</th>
                    )}
                    <th scope="col">Description</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map(([name, description]) => (
                    <tr key={name}>
                      <th scope="row">
                        <span className="semantic-tokens-token-name">
                          {name.startsWith('--color-') && (
                            <span
                              className="semantic-tokens-swatch"
                              aria-hidden="true"
                              style={{ backgroundColor: `var(${name})` } as CSSProperties}
                            />
                          )}
                          <code>{name}</code>
                        </span>
                      </th>
                      {densityDependent ? (
                        densities.map((density) => (
                          <td key={density}>
                            {profiles[density].has(name) ? (
                              <code>{profiles[density].get(name)}</code>
                            ) : (
                              <NotSet />
                            )}
                          </td>
                        ))
                      ) : (
                        <td>{base.has(name) ? <code>{base.get(name)}</code> : <NotSet />}</td>
                      )}
                      <td>{description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        })}
    </>
  )
}

function TokenGroup({
  title,
  tables,
  values,
  children,
}: {
  title: string
  tables: TokenTable[]
  values: ThemeValues
  children: ReactNode
}) {
  const [showStructure, setShowStructure] = useState(false)
  const demoId = useId()
  const headingId = `semantic-tokens-${title.toLowerCase()}`
  return (
    <section className="semantic-tokens-group" aria-labelledby={headingId}>
      <div className="semantic-tokens-group-heading">
        <h2 id={headingId}>{title}</h2>
        <Button.Root
          type="button"
          variant="outline"
          size="sm"
          aria-pressed={showStructure}
          aria-controls={demoId}
          aria-label={`Show ${title.toLowerCase()} structure`}
          onClick={() => setShowStructure((current) => !current)}
        >
          Show structure
        </Button.Root>
      </div>
      <div
        id={demoId}
        className="semantic-tokens-demo"
        data-show-structure={showStructure ? '' : undefined}
      >
        {children}
      </div>
      {tables.map(({ title: tableTitle, tokens }, index) => (
        <div className="semantic-tokens-table-group" key={tableTitle ?? index}>
          {tableTitle && <h3>{tableTitle}</h3>}
          <TokenRows tokens={tokens} values={values} />
        </div>
      ))}
    </section>
  )
}

function SemanticTokensPage({ theme }: { theme: string }) {
  const values = valuesFor(theme)
  const unset = catalogNames.filter((name) => !values.names.has(name))
  const extra = [...values.names].filter((name) => !catalogNames.includes(name))
  return (
    <main className="semantic-tokens" data-spark-layer="0" data-density="default">
      <header>
        <h1>Semantic tokens</h1>
        <p>
          {catalogNames.length} tokens for the <strong>{theme}</strong> theme. Values show CSS
          declarations, including aliases and calculations.
        </p>
        {unset.length > 0 && (
          <p>
            Not set by this theme:{' '}
            {unset.map((name, index) => (
              <span key={name}>
                {index > 0 && ', '}
                <code>{name}</code>
              </span>
            ))}
            .
          </p>
        )}
        {extra.length > 0 && (
          <p>
            Set by this theme but not documented here:{' '}
            {extra.map((name, index) => (
              <span key={name}>
                {index > 0 && ', '}
                <code>{name}</code>
              </span>
            ))}
            .
          </p>
        )}
        <p>
          Density-dependent examples and values show sm, default and lg. Show structure outlines all
          rendered elements and nested component parts in each demo.
        </p>
      </header>
      <TokenGroup title="Sizing" tables={sizing} values={values}>
        <SizingDemo />
      </TokenGroup>
      <TokenGroup title="Spacing" tables={spacing} values={values}>
        <SpacingDemo />
      </TokenGroup>
      <TokenGroup title="Focus" tables={focus} values={values}>
        <FocusDemo />
      </TokenGroup>
      <TokenGroup title="Colors" tables={colors} values={values}>
        <ColorsDemo />
      </TokenGroup>
      <TokenGroup title="Typography" tables={typography} values={values}>
        <TypographyDemo />
      </TokenGroup>
      <TokenGroup title="Radii" tables={radii} values={values}>
        <RadiiDemo />
      </TokenGroup>
      <TokenGroup title="Elevation" tables={elevation} values={values}>
        <ElevationDemo />
      </TokenGroup>
      <TokenGroup title="Motion" tables={motion} values={values}>
        <MotionDemo />
      </TokenGroup>
      <footer>
        Values read from <code>packages/themes/src/{theme}/tokens.css</code>. Surface scopes and
        accessibility preferences can override defaults. Primitive palette and internal functional
        variables are documented separately.
      </footer>
    </main>
  )
}

const meta = {
  title: 'Design System/Semantic Tokens',
  parameters: { layout: 'fullscreen', controls: { disable: true } },
  tags: ['!autodocs'],
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>
export const Overview: Story = {
  render: (_, { globals }) => <SemanticTokensPage theme={resolveTheme(globals.theme)} />,
  play: async ({ canvas, globals }) => {
    if (resolveTheme(globals.theme) !== 'modern') return
    const buttons = canvas.getAllByRole('button', { name: 'Add item' })
    const inputs = canvas.getAllByRole('textbox', { name: 'Project name' })
    const scale = parseFloat(getComputedStyle(document.documentElement).fontSize) / 16
    for (const [index, height] of [28, 36, 42].entries()) {
      await expect(buttons[index].getBoundingClientRect().height).toBeCloseTo(height * scale, 0)
      await expect(inputs[index].getBoundingClientRect().height).toBeCloseTo(height * scale, 0)
    }
  },
}

/** Modern fields lighten on layers 0–2 and darken on the overlay plane. */
export const FieldSurfaces: Story = {
  render: () => (
    <main data-layout="grid" data-spark-layer="0">
      {[0, 1, 2, 3].map((layer) => (
        <section
          key={layer}
          data-spark-layer={layer}
          data-layout="outer column"
          aria-label={`Layer ${layer}`}
        >
          <strong>Layer {layer}</strong>
          <Field label="Branch prefix">
            <Input defaultValue="feature/" />
          </Field>
          <Field label="Output style">
            <Select
              items={[
                { value: 'default', label: 'Default' },
                { value: 'concise', label: 'Concise' },
                { value: 'detailed', label: 'Detailed' },
              ]}
              parts={{ root: { defaultValue: ['default'] } }}
            />
          </Field>
          <SegmentGroup
            items={[
              { value: 'normal', label: 'Normal' },
              { value: 'focus', label: 'Focus' },
            ]}
            parts={{ root: { 'aria-label': 'Transcript view', defaultValue: 'normal' } }}
          />
        </section>
      ))}
    </main>
  ),
  play: async ({ canvas, globals, userEvent }) => {
    if (resolveTheme(globals.theme) !== 'modern' || matchMedia('(forced-colors: active)').matches)
      return
    const layers = canvas.getAllByRole('region')
    const transparent = 'rgba(0, 0, 0, 0)'
    for (const [layer, fill] of [2, 3, null, 2].entries()) {
      const fields = layers[layer].querySelectorAll(
        '.spark-input-control, [role="combobox"], [role="radiogroup"]',
      )
      await expect(fields).toHaveLength(3)
      for (const field of fields) {
        const style = getComputedStyle(field)
        // An actual pointer over the preview may already be showing the hover fill.
        if (!field.matches(':hover')) {
          if (fill === null) {
            // Layer 2 uses a tint beyond the highest numbered surface.
            await expect(style.backgroundColor).not.toBe(
              getComputedStyle(layers[3]).backgroundColor,
            )
          } else {
            await expect(style.backgroundColor).toBe(getComputedStyle(layers[fill]).backgroundColor)
          }
        }
        await expect(style.borderTopColor).toBe(transparent)
      }
    }
    const input = canvas.getAllByRole('textbox', { name: 'Branch prefix' })[0]
    const box = input.closest('.spark-input-control')!
    const height = box.getBoundingClientRect().height
    await userEvent.click(input)
    await expect(getComputedStyle(box).borderTopColor).not.toBe(transparent)
    await expect(box.getBoundingClientRect().height).toBe(height)
    await userEvent.click(canvas.getByText('Layer 0'))
    await expect(getComputedStyle(box).borderTopColor).toBe(transparent)
  },
}

// A Button's fill: the primary look paints a gradient, so read the image as well as the color.
function fillOf(element: Element) {
  const { backgroundColor, backgroundImage } = getComputedStyle(element)
  return `${backgroundColor} ${backgroundImage}`
}

/** Keyboard focus shows the hover look and no outline; data-spark-focus="ring" adds the full ring. */
export const Focus: Story = {
  render: () => (
    <main className="semantic-tokens" data-spark-layer="0" data-density="default">
      <FocusDemo />
    </main>
  ),
  play: async ({ canvas, userEvent }) => {
    // Default: the focused Button takes its hover fill and no outline.
    const [quiet, ring] = canvas.getAllByRole('button', { name: 'Save' })
    const restFill = fillOf(quiet)
    await userEvent.tab()
    await expect(quiet).toHaveFocus()
    // The fill transitions, so wait for it to settle.
    await waitFor(() => expect(fillOf(quiet)).not.toBe(restFill))
    const focusFill = fillOf(quiet)
    await expect(getComputedStyle(quiet).outlineWidth).toBe('0px')

    // A Slider thumb has no hover look: it keeps the quiet ring.
    const [quietThumb] = canvas.getAllByRole('slider')
    quietThumb.focus()
    await expect(getComputedStyle(quietThumb).outlineWidth).toBe('1px')

    // Opted in: the same fill plus the full ring.
    ring.focus()
    await expect(ring).toHaveFocus()
    await waitFor(() => expect(fillOf(ring)).toBe(focusFill))
    await expect(getComputedStyle(ring).outlineWidth).toBe('2px')
    await expect(getComputedStyle(ring).outlineOffset).toBe('2px')
  },
}
