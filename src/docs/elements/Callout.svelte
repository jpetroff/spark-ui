<!-- > [!WARNING] Optional title -->
<script lang="ts">
  import type { Snippet } from 'svelte'
  import CircleAlert from '@lucide/svelte/icons/circle-alert'
  import Info from '@lucide/svelte/icons/info'
  import Lightbulb from '@lucide/svelte/icons/lightbulb'
  import OctagonX from '@lucide/svelte/icons/octagon-x'
  import TriangleAlert from '@lucide/svelte/icons/triangle-alert'
  import { calloutTitles, type CalloutKind } from '../lib/callouts'

  let { kind, title, children }: { kind: CalloutKind; title?: string; children?: Snippet } =
    $props()

  const icons = {
    note: CircleAlert,
    tip: Lightbulb,
    important: Info,
    warning: TriangleAlert,
    caution: OctagonX,
  }
  const Icon = $derived(icons[kind])
</script>

<div class={['callout', kind]} role="note">
  <Icon size={20} aria-hidden="true" />
  <div>
    <div class="title">
      {#if title}<span class="spark-visually-hidden">{calloutTitles[kind]}: </span>{title}
      {:else}{calloutTitles[kind]}{/if}
    </div>
    <div class="flow compact">{@render children?.()}</div>
  </div>
</div>

<style>
  .callout {
    --accent: var(--color-ash);
    --fill: var(--color-slab);
    display: grid;
    grid-template-columns: 20px minmax(0, 1fr);
    gap: 14px;
    padding: 16px 20px;
    border-radius: var(--radius-site);
    border: 1px solid color-mix(in srgb, var(--accent) 35%, transparent);
    background: color-mix(in srgb, var(--fill) 35%, transparent);
  }
  .callout > :global(svg) { margin-top: 3px; color: var(--accent); }
  .title { color: var(--accent); font-weight: 500; }
  .flow:not(:empty) { margin-top: 4px; }
  .tip { --accent: var(--color-text-success); --fill: var(--color-background-success); }
  .important { --accent: var(--color-text-info); --fill: var(--color-background-info); }
  .warning { --accent: var(--color-text-warning); --fill: var(--color-background-warning); }
  .caution { --accent: var(--color-text-danger); --fill: var(--color-background-danger); }
</style>
