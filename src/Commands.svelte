<script lang="ts">
  import { onDestroy } from 'svelte'
  import Check from '@lucide/svelte/icons/check'
  import Copy from '@lucide/svelte/icons/copy'

  const commands = [
    ['List the component parts', 'node .spark-ui/cli.mjs parts select'],
    ['Read the prop definitions', 'node .spark-ui/cli.mjs props select'],
    ['Review the selection pattern', 'node .spark-ui/cli.mjs guide pattern-select'],
  ]

  const snippets: HTMLElement[] = []
  let copied = $state('')
  let status = $state('')
  let timer: ReturnType<typeof setTimeout>

  async function copy(command: string, code: HTMLElement) {
    clearTimeout(timer)
    try {
      await navigator.clipboard.writeText(command)
      copied = command
      status = 'Command copied'
    } catch {
      window.getSelection()?.selectAllChildren(code)
      copied = ''
      status = 'Command selected. Use your keyboard to copy it.'
    }
    timer = setTimeout(() => {
      copied = ''
      status = ''
    }, 3000)
  }

  onDestroy(() => clearTimeout(timer))
</script>

<div class="mb-5 text-[15px] leading-[1.4]">Select reference</div>
{#each commands as [purpose, command], index}
  <div class="flex min-h-[72px] items-center justify-between gap-4 border-t border-ruling py-4">
    <div class="grid min-w-0 gap-2">
      <span class="text-[16px] text-ash">{purpose}</span>
      <code
        bind:this={snippets[index]}
        class="text-[14px] leading-[1.55] wrap-anywhere max-[521px]:text-[12px]"
      >{command}</code>
    </div>
    <button
      type="button"
      class="grid size-10 shrink-0 place-items-center text-ash hover:text-apricot"
      aria-label="Copy {command}"
      onclick={() => copy(command, snippets[index])}
    >
      {#if copied === command}
        <Check size={17} class="text-apricot" />
      {:else}
        <Copy size={17} />
      {/if}
    </button>
  </div>
{/each}
<div role="status" class="min-h-5 text-[14px] text-apricot">{status}</div>
