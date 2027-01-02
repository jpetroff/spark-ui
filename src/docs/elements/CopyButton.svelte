<script lang="ts">
  import Check from '@lucide/svelte/icons/check'
  import Copy from '@lucide/svelte/icons/copy'
  import { clipboard } from '../../copy.svelte'

  let { text, what = 'Code', source }: { text: string; what?: string; source?: Element } = $props()
</script>

<button
  type="button"
  aria-label="Copy {what.toLowerCase()}"
  onclick={() => clipboard.copy(text, { what, source })}
>
  {#if clipboard.copied === text}<Check size={16} />{:else}<Copy size={16} />{/if}
</button>

<style>
  button {
    display: grid;
    flex: none;
    place-items: center;
    width: 32px;
    height: 32px;
    border-radius: var(--radius-site);
    color: var(--color-faint);
  }
  button:hover { color: var(--color-spark); }
</style>
