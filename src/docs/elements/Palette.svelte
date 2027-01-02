<!--
  <palette name="stone-neutral" />                                          a ramp, one row a step
  <palette names="info danger" steps="275 450 700" layout="grid" />         a compact chart
-->
<script lang="ts">
  import Check from '@lucide/svelte/icons/check'
  import { clipboard } from '../../copy.svelte'
  import FormatPicker from './FormatPicker.svelte'
  import Problem from './Problem.svelte'
  import { formatColor, parseCssColor, readableOn } from '../lib/color'
  import { preferences } from '../lib/preferences.svelte'
  import { palette } from '../lib/theme'

  let { attributes = {} }: { attributes?: Record<string, string> } = $props()

  const list = (text = '') => text.split(/[\s,]+/).filter(Boolean)
  const names = $derived(list(attributes.names ?? attributes.name))
  const unknown = $derived(names.filter((name) => !palette.has(name)))
  const shown = $derived(list(attributes.steps))
  const grid = $derived(attributes.layout === 'grid')
  const families = $derived(
    names
      .filter((name) => palette.has(name))
      .map((name) => ({
        name,
        steps: palette
          .get(name)!
          .filter(({ step }) => !shown.length || shown.includes(step))
          .map((step) => ({ ...step, color: parseCssColor(step.value)! })),
      })),
  )
  const title = (name: string) => (name[0]!.toUpperCase() + name.slice(1)).replaceAll('-', ' ')
</script>

{#if !names.length || unknown.length}
  <Problem>
    {unknown.length ? `There is no palette “${unknown.join(', ')}”.` : 'A palette needs a name.'}
    Use {[...palette.keys()].join(', ')}.
  </Problem>
{:else}
  <div data-layout={attributes['data-layout']}>
    <FormatPicker />
    <div class={grid ? 'grid' : 'ramps'}>
      {#each families as { name, steps } (name)}
        <section aria-label="{title(name)} palette">
          <div class="name">{title(name)}</div>
          <ul>
            {#each steps as { name: token, step, color } (token)}
              {@const value = formatColor(color, preferences.colorFormat)}
              <li>
                <button
                  type="button"
                  title="Copy {value}"
                  aria-label="Copy {token}, {value}"
                  style:background="var(--{token})"
                  style:color={readableOn(color)}
                  onclick={() => clipboard.copy(value, { what: `${token} (${value})` })}
                >
                  <span>{step}</span>
                  {#if !grid}
                    <span class="value">{value}</span>
                  {/if}
                  {#if clipboard.copied === value}<Check size={14} aria-hidden="true" />{/if}
                </button>
              </li>
            {/each}
          </ul>
        </section>
      {/each}
    </div>
  </div>
{/if}

<style>
  .ramps {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(280px, 100%), 1fr));
    gap: 28px 20px;
    margin-top: 16px;
  }
  .name { margin-bottom: 10px; color: var(--color-chalk); font: 500 16px/1.4 var(--font-sans); }
  button {
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    font: 13px/20px var(--font-mono);
  }
  button:focus-visible { position: relative; z-index: 1; }
  .ramps li:first-child button { border-radius: var(--radius-site) var(--radius-site) 0 0; }
  .ramps li:last-child button {
    border-bottom-left-radius: var(--radius-site);
    border-bottom-right-radius: var(--radius-site);
  }
  .ramps button { min-height: 36px; padding: 8px 14px; text-align: left; }
  .value { margin-left: auto; opacity: 0; }
  li:hover .value, button:focus-visible .value { opacity: 1; }
  /* Without a pointer to hover with, every value stays visible. */
  @media (hover: none) { .value { opacity: 1; } }

  .grid { display: grid; gap: 12px; margin-top: 16px; }
  .grid section { display: grid; grid-template-columns: 120px minmax(0, 1fr); align-items: center; }
  .grid .name { margin: 0; font-size: 15px; }
  .grid ul { display: flex; flex-wrap: wrap; gap: 12px; }
  .grid button {
    justify-content: center;
    width: 48px;
    height: 48px;
    border-radius: var(--radius-site);
    box-shadow: inset 0 0 0 1px #ffffff1f;
  }
  .grid button:has(:global(svg)) > span { display: none; }
  @media (max-width: 520px) {
    .grid section { grid-template-columns: minmax(0, 1fr); gap: 8px; }
  }
</style>
