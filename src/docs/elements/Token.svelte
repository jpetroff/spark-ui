<!-- <token name="color-text-info" />: a token with a live swatch. A click copies var(--…). -->
<script lang="ts">
  import { clipboard } from '../../copy.svelte'
  import Problem from './Problem.svelte'
  import { isColor, isToken, resolveToken, tokenName } from '../lib/theme'

  let { attributes = {}, name = attributes.name ?? '', plain = false } = $props<{
    attributes?: Record<string, string>
    name?: string
    /** Leaves out the value, for places that show it separately. */
    plain?: boolean
  }>()

  const token = $derived(tokenName(name))
  const reference = $derived(`var(--${token})`)
  let button = $state<HTMLElement>()
  const value = $derived(button && !isColor(token) && !plain ? resolveToken(token, button) : '')
</script>

{#if isToken(token)}
  <button
    type="button"
    title="Copy {reference}"
    bind:this={button}
    onclick={() => clipboard.copy(reference, { what: 'Token' })}
  >
    {#if isColor(token)}<i class="swatch" style:--fill={reference}></i>{/if}
    {token}
    {#if value}<span>{value}</span>{/if}
  </button>
{:else}
  <Problem>There is no token “{token}”.</Problem>
{/if}

<style>
  button {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    max-width: 100%;
    padding: 2px 10px;
    border-radius: 999px;
    background: var(--color-metal);
    color: var(--color-chalk);
    font: 13px/20px var(--font-mono);
    text-align: left;
    overflow-wrap: anywhere;
    vertical-align: middle;
  }
  button:hover { background: var(--color-active); }
  .swatch {
    flex: none;
    width: 14px;
    height: 14px;
    border-radius: 50%;
    /* Translucent tokens show over a light and a dark half. */
    background:
      linear-gradient(var(--fill), var(--fill)),
      linear-gradient(135deg, var(--color-carbon) 50%, var(--color-crossing) 50%);
    box-shadow: inset 0 0 0 1px #ffffff2e;
  }
  span { color: var(--color-faint); }
</style>
