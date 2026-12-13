/**
 * Storybook-only helpers that document the three ways to build every Spark component:
 *
 *   parts   compound subcomponents assembled like HTML (`<Accordion.Root>…</Accordion.Root>`)
 *   slots   the assembled component with React nodes / Svelte snippets in its content props
 *   object  the assembled component driven only by data and the nested `parts` object
 *
 * Each component keeps one example per style and framework in `src/examples/`:
 * `parts.tsx`, `slots.tsx`, `object.tsx` and their `.svelte` twins. The React files render
 * live; both are type-checked (`pnpm typecheck`) and shown as source on the docs page.
 */
import { useContext, useId, useState, type ComponentType } from 'react'
import type { StoryObj } from '@storybook/react-vite'
import {
  Canvas,
  Controls,
  Description,
  DocsContext,
  Heading,
  Markdown,
  Primary,
  Source,
  Stories,
  Subheading,
  Subtitle,
  Title,
} from '@storybook/addon-docs/blocks'

export const compositionKinds = ['parts', 'slots', 'object'] as const
export type CompositionKind = (typeof compositionKinds)[number]

export interface CompositionParameter {
  kind: CompositionKind
  react: string
  svelte?: string
}

const labels: Record<CompositionKind, string> = {
  parts: 'Compose from parts',
  slots: 'Fill property slots',
  object: 'Configure with a property object',
}

const summaries: Record<CompositionKind, (name: string) => string> = {
  parts: (name) =>
    `Build the DOM yourself, like HTML: nest \`${name}.Root\` and its subcomponents as children, ` +
    'reorder them, wrap them in your own elements or leave parts out. Behavior, state and ' +
    'accessibility come from the parts; the markup is entirely yours.',
  slots: (name) =>
    `Use the assembled \`<${name} />\` and hand it content through its predefined slot props: ` +
    'React nodes in React, snippets in Svelte. The anatomy stays fixed, the content is anything ' +
    'you can render.',
  object: (name) =>
    `Create \`<${name} />\` programmatically from plain data. Content props take strings and ` +
    'arrays, and the nested `parts` object forwards typed props (state, events, classes) to ' +
    'every subcomponent: a one-liner that is easy to generate, store or serialize.',
}

/** Rewrites repository-only imports to what a registry consumer writes. */
function toConsumerSource(source: string) {
  return source
    .replace(/(['"])@spark\/([\w-]+)\/svelte\.ts\1/g, `$1$lib/components/ui/$2$1`)
    .replace(/(['"])@spark\/([\w-]+)\/react\.tsx\1/g, `$1@/components/ui/$2$1`)
    .trim()
}

type Sources = Record<string, unknown>
type Components = Record<string, unknown>

/**
 * Creates the three composition stories from a component's `./examples` folder.
 * Pass both globs from the stories file so Vite resolves them relative to it:
 *
 * ```ts
 * const compose = compositionStories(
 *   import.meta.glob('./examples/*.tsx', { eager: true, import: 'default' }),
 *   import.meta.glob('./examples/*', { eager: true, import: 'default', query: '?raw' }),
 * )
 * export const ComposeParts: StoryObj = compose.parts
 * ```
 */
export function compositionStories(components: Components, sources: Sources) {
  const story = (kind: CompositionKind): StoryObj => {
    const Example = components[`./examples/${kind}.tsx`] as ComponentType | undefined
    const react = sources[`./examples/${kind}.tsx`]
    const svelte = sources[`./examples/${kind}.svelte`]
    if (!Example || typeof react !== 'string') {
      throw new Error(`Missing composition example ./examples/${kind}.tsx`)
    }
    const composition: CompositionParameter = {
      kind,
      react: toConsumerSource(react),
      svelte: typeof svelte === 'string' ? toConsumerSource(svelte) : undefined,
    }
    return {
      render: () => <Example />,
      parameters: {
        composition,
        controls: { disable: true },
        docs: { source: { code: composition.react, language: 'tsx' } },
      },
    }
  }
  // Getters: a component without one of the styles (e.g. no slot props) simply omits that export.
  return {
    get parts() {
      return story('parts')
    },
    get slots() {
      return story('slots')
    },
    get object() {
      return story('object')
    },
  }
}

/** Keeps the composition examples out of the generic Stories list; they get their own section. */
export const isCompositionStory = (story: { parameters?: Record<string, unknown> }) =>
  Boolean(story.parameters?.composition)

const frameworkStyles = `
.spark-docs-framework { margin-block: -24px 40px; }
.spark-docs-framework-tabs { display: flex; gap: 4px; margin-block-end: -8px; }
.spark-docs-framework-tabs button {
  font: inherit; font-size: 13px; font-weight: 700; cursor: pointer;
  padding: 6px 12px; border: 0; border-radius: 4px 4px 0 0;
  color: #c9cdcf; background: #2e3438;
}
.spark-docs-framework-tabs button[aria-selected='true'] { color: #fff; background: #202020; }
`

export function FrameworkSource({ react, svelte }: { react: string; svelte?: string }) {
  const [framework, setFramework] = useState<'react' | 'svelte'>('react')
  const id = useId()
  const tabs = svelte ? (['react', 'svelte'] as const) : (['react'] as const)
  const code = framework === 'svelte' && svelte ? svelte : react
  return (
    <div className="spark-docs-framework">
      <style>{frameworkStyles}</style>
      <div role="tablist" aria-label="Framework" className="spark-docs-framework-tabs">
        {tabs.map((tab) => (
          <button
            key={tab}
            id={`${id}-${tab}`}
            type="button"
            role="tab"
            aria-selected={framework === tab}
            aria-controls={`${id}-panel`}
            onClick={() => setFramework(tab)}
          >
            {tab === 'react' ? 'React' : 'Svelte'}
          </button>
        ))}
      </div>
      <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-${framework}`}>
        <Source code={code} language={framework === 'svelte' ? 'html' : 'tsx'} dark />
      </div>
    </div>
  )
}

/** One documented composition style: heading, explanation, live example and source tabs. */
function CompositionExample({
  name,
  story,
}: {
  name: string
  story: { moduleExport: unknown; parameters: Record<string, unknown> }
}) {
  const { kind, react, svelte } = story.parameters.composition as CompositionParameter
  return (
    <>
      <Subheading>{labels[kind]}</Subheading>
      <Markdown>{summaries[kind](name)}</Markdown>
      <Canvas of={story.moduleExport} sourceState="none" />
      <FrameworkSource react={react} svelte={svelte} />
    </>
  )
}

const missing: Record<CompositionKind, (name: string) => string> = {
  parts: (name) => `\`${name}\` is a single element with no subcomponents to assemble.`,
  slots: (name) =>
    `\`${name}\` renders no caller-supplied content, so it has no slot props. ` +
    'Assemble it from parts or configure it with a property object instead.',
  object: (name) => `\`${name}\` has no property object.`,
}

function MissingExample({ kind, name }: { kind: CompositionKind; name: string }) {
  return (
    <>
      <Subheading>{labels[kind]}</Subheading>
      <Markdown>{missing[kind](name)}</Markdown>
    </>
  )
}

/** Autodocs page: the default blocks plus a Composition section when examples exist. */
export function ComponentDocsPage() {
  const context = useContext(DocsContext)
  const stories = context.componentStories()
  const examples = compositionKinds.flatMap((kind) =>
    stories.filter(
      (story) => (story.parameters.composition as CompositionParameter | undefined)?.kind === kind,
    ),
  )
  const title = stories[0]?.title ?? ''
  const name = title.split('/').at(-1)?.trim() ?? title
  return (
    <>
      <Title />
      <Subtitle />
      <Description of="meta" />
      <Primary />
      <Controls />
      {examples.length > 0 && (
        <>
          <Heading>Composition</Heading>
          <Markdown>
            {`${name} can be built in three interchangeable ways, from full control over the DOM ` +
              'to a single line of data. Mix them freely: every style renders the same accessible ' +
              'parts. See **Guides / Composition** for the full picture.'}
          </Markdown>
          {compositionKinds.map((kind) => {
            const story = examples.find(
              (example) => (example.parameters.composition as CompositionParameter).kind === kind,
            )
            return story ? (
              <CompositionExample key={kind} name={name} story={story} />
            ) : (
              <MissingExample key={kind} kind={kind} name={name} />
            )
          })}
        </>
      )}
      <Stories />
    </>
  )
}
