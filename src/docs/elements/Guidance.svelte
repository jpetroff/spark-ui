<!-- <do> and <dont>, alone or side by side in <compare> -->
<script lang="ts">
  import type { Snippet } from 'svelte'
  import CircleCheck from '@lucide/svelte/icons/circle-check'
  import CircleX from '@lucide/svelte/icons/circle-x'

  let { avoid = false, children }: { avoid?: boolean; children?: Snippet } = $props()
</script>

<section class:avoid>
  <div class="verdict">
    {#if avoid}<CircleX size={18} aria-hidden="true" />Don’t
    {:else}<CircleCheck size={18} aria-hidden="true" />Do{/if}
  </div>
  <div class="flow compact">{@render children?.()}</div>
</section>

<style>
  section {
    --accent: var(--color-text-success);
    min-width: 0;
    padding-top: 12px;
    border-top: 2px solid var(--accent);
  }
  .avoid { --accent: var(--color-text-danger); }
  .verdict {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 12px;
    color: var(--accent);
    font-weight: 500;
  }
</style>
