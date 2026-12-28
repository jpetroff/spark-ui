<!-- <tokens match="color-background-*" />: names, values and purpose from the theme's tokens.css. -->
<script lang="ts">
  import FormatPicker from './FormatPicker.svelte'
  import Problem from './Problem.svelte'
  import Token from './Token.svelte'
  import { formatColor, parseCssColor } from '../lib/color'
  import { preferences } from '../lib/preferences.svelte'
  import { isColor, resolveToken, tokens } from '../lib/theme'
  import { matchNames } from '../lib/theme-source'

  let { attributes = {} }: { attributes?: Record<string, string> } = $props()

  const rows = $derived(
    matchNames(tokens.keys(), attributes.match ?? '').map((name) => tokens.get(name)!),
  )
  let root = $state<HTMLElement>()

  function value(name: string) {
    if (!root) return ''
    const resolved = resolveToken(name, root)
    const color = isColor(name) ? parseCssColor(resolved) : undefined
    return color ? formatColor(color, preferences.colorFormat) : resolved
  }
</script>

{#if rows.length}
  <div bind:this={root} data-layout={attributes['data-layout']}>
    {#if rows.some(({ name }) => isColor(name))}<FormatPicker />{/if}
    <div class="scroll">
      <table>
        <thead><tr><th>Token</th><th>Value</th><th>Purpose</th></tr></thead>
        <tbody>
          {#each rows as { name, purpose, usedBy } (name)}
            <tr>
              <td><Token {name} plain /></td>
              <td class="value">{value(name)}</td>
              <td>{purpose}{#if usedBy}<div class="used">Used by {usedBy}</div>{/if}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  </div>
{:else}
  <Problem>No token matches “{attributes.match ?? ''}”.</Problem>
{/if}

<style>
  .scroll { overflow-x: auto; }
  table { width: 100%; min-width: 640px; font-size: 15px; line-height: 1.5; }
  :is(th, td) {
    padding: 12px 20px 12px 0;
    border-bottom: 1px solid var(--color-ruling);
    text-align: left;
    vertical-align: top;
  }
  th { color: var(--color-chalk); font-weight: 500; }
  td:first-child { white-space: nowrap; }
  .value { min-width: 120px; font: 13px/24px var(--font-mono); overflow-wrap: anywhere; }
  .used { margin-top: 4px; color: var(--color-faint); font-size: 14px; }
</style>
