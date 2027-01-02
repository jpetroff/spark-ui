<!-- <badge type="new" /> or <badge type="new">Since 1.2</badge> -->
<script lang="ts">
  import type { Snippet } from 'svelte'
  import Problem from './Problem.svelte'

  interface Props {
    attributes?: Record<string, string>
    raw?: string
    children?: Snippet
  }
  let { attributes = {}, raw = '', children }: Props = $props()

  const tones: Record<string, string> = {
    new: 'info',
    stable: 'success',
    beta: 'warning',
    experimental: 'warning',
    deprecated: 'danger',
    neutral: 'neutral',
  }
  const type = $derived(attributes.type ?? 'neutral')
</script>

{#if tones[type]}
  <span class={tones[type]}>
    {#if raw.endsWith('/>')}{type[0]!.toUpperCase() + type.slice(1)}{:else}{@render children?.()}{/if}
  </span>
{:else}
  <Problem>There is no badge “{type}”. Use {Object.keys(tones).join(', ')}.</Problem>
{/if}

<style>
  span {
    display: inline-block;
    border-radius: var(--radius-site);
    padding: 1px 8px;
    background: var(--color-metal);
    color: var(--color-chalk);
    font: 500 13px/20px var(--font-sans);
    letter-spacing: normal;
    vertical-align: middle;
  }
  .info { background: var(--color-background-info); color: var(--color-text-info); }
  .success { background: var(--color-background-success); color: var(--color-text-success); }
  .warning { background: var(--color-background-warning); color: var(--color-text-warning); }
  .danger { background: var(--color-background-danger); color: var(--color-text-danger); }
</style>
