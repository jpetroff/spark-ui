<!--
  A component in several states, side by side. Names other than pointer and focus states are
  props to switch on. `rows` repeats the line for each value of one prop:

  <states component="button" show="rest hover disabled" rows="variant: default outline">
-->
<script lang="ts">
  import type { Snippet } from 'svelte'
  import Embed from './Embed.svelte'
  import Problem from './Problem.svelte'
  import { componentProps, type Attributes } from '../lib/component'
  import { forcedStates } from '../lib/force-state'

  let {
    attributes = {},
    raw = '',
    children,
  }: { attributes?: Attributes; raw?: string; children?: Snippet } = $props()

  const parsed = $derived.by(() => {
    const { component, export: exported, target, show = 'rest', rows = '', layer, ...rest } =
      attributes
    delete rest['data-layout']
    if (!component) return
    const [, prop = '', values = ''] = rows.match(/^\s*([\w-]+)\s*:\s*(.+)$/) ?? []
    const list = (text: string) => text.split(/[\s,]+/).filter(Boolean)
    const cell = (name: string, row: string) => ({
      name,
      force: forcedStates.includes(name) ? name : undefined,
      props: componentProps({
        ...rest,
        ...(row && { [prop]: row }),
        ...(name !== 'rest' && !forcedStates.includes(name) && { [name]: '' }),
      }),
    })
    const names = list(show)
    const table = (values ? list(values) : ['']).map((row) => ({
      row,
      cells: names.map((name) => cell(name, row)),
    }))
    return { component, exported, target, layer, names, table }
  })
  const content = $derived(raw.trimEnd().endsWith('/>') ? undefined : children)
  const label = (name: string) =>
    name === 'focus-visible'
      ? 'Keyboard focus'
      : name.replace(/^default(?=[A-Z])/, '').replace(/^./, (first) => first.toUpperCase())
</script>

{#if !parsed}
  <Problem>States need a component.</Problem>
{:else}
  <div class="states" data-layout={attributes['data-layout']} data-spark-layer={parsed.layer ?? '0'}>
    {#each parsed.table as { row, cells } (row)}
      {#if row}<div class="row">{label(row)}</div>{/if}
      <div class="cells">
        {#each cells as { name, force, props } (name)}
          <figure>
            <div data-preview>
              <Embed
                component={parsed.component}
                exported={parsed.exported}
                target={parsed.target}
                componentProps={props}
                {force}
                children={content}
              />
            </div>
            <figcaption>{label(name)}</figcaption>
          </figure>
        {/each}
      </div>
    {/each}
  </div>
{/if}

<style>
  .states {
    padding: 28px 32px;
    border: 1px solid var(--color-ruling);
    border-radius: var(--radius-site);
  }
  .cells {
    display: flex;
    flex-wrap: wrap;
    gap: 24px;
  }
  .row { margin-bottom: 12px; color: var(--color-chalk); font: 500 15px/1.4 var(--font-sans); }
  .cells + .row { margin-top: 28px; }
  figure { display: grid; min-width: 76px; gap: 10px; align-content: end; justify-items: start; }
  [data-preview] { font: 300 16px/1.5 var(--font-family-ui); max-width: 100%; }
  figcaption { color: var(--color-faint); font: 14px/1.4 var(--font-sans); }
  @media (max-width: 520px) {
    .states { padding: 20px 16px; }
  }
</style>
