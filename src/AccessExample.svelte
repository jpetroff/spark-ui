<script lang="ts">
  import Check from '@lucide/svelte/icons/check'
  import ChevronDown from '@lucide/svelte/icons/chevron-down'
  import Eye from '@lucide/svelte/icons/eye'
  import MessageCircle from '@lucide/svelte/icons/message-circle'
  import Pencil from '@lucide/svelte/icons/pencil'

  let { measured, selected = $bindable() }: { measured: boolean; selected: string } = $props()
  let open = $state(true)
  let trigger = $state<HTMLButtonElement>()
  const options = [
    { value: 'edit', label: 'Can edit', hint: 'Edit files and leave comments', icon: Pencil },
    { value: 'comment', label: 'Can comment', hint: 'View files and leave comments', icon: MessageCircle },
    { value: 'view', label: 'Can view', hint: 'View files only', icon: Eye },
  ]

  function handleKey(event: KeyboardEvent) {
    if (event.key === 'Escape' && !measured && open) {
      open = false
      trigger?.focus()
    }
  }
</script>

<div class="example grid w-full max-w-[380px]" class:measured>
  {#if measured}
    <div class="flex justify-between px-1 text-[14px] text-apricot">
      <span>Icon</span><span>Label and description</span><span>State</span>
    </div>
  {/if}

  <div class="permissions grid content-start gap-2 leading-[1.4]">
    {#if !measured}
      <span id="access-label" class="text-[0.94em] font-medium">Project access</span>
      <button
        type="button"
        class="flex min-h-[42px] items-center justify-between rounded-md border border-crossing bg-graphite hover:border-ash"
        aria-expanded={open}
        aria-controls="access-options"
        aria-labelledby="access-label current-role"
        bind:this={trigger}
        onclick={() => (open = !open)}
        onkeydown={handleKey}
      >
        <span id="current-role">{options.find((option) => option.value === selected)?.label}</span>
        <ChevronDown size={16} class={open ? 'rotate-180' : ''} />
      </button>
    {/if}

    <div
      class="choices grid"
      role="radiogroup"
      id="access-options"
      aria-label="Project access"
      hidden={!open}
    >
      {#each options as option}
        <label class="relative grid cursor-pointer items-center rounded-md">
          <input
            class="sr-only"
            type="radio"
            name="role"
            value={option.value}
            bind:group={selected}
            onkeydown={handleKey}
          />
          <option.icon size={18} />
          <span class="value grid gap-0.5 leading-[1.35] text-chalk">
            <span class="font-[550]">{option.label}</span>
            <span class="text-[0.875em] text-ash">{option.hint}</span>
          </span>
          {#if option.value === selected}
            <Check size={18} />
          {/if}
        </label>
      {/each}
    </div>
  </div>

  <div class="flex flex-wrap items-center justify-between gap-2 border-t border-ruling pt-4 text-[15px] leading-[1.4] text-ash">
    <span>{measured ? 'Slot spacing' : 'Selected value'}</span>
    <output class="font-mono text-[14px] leading-normal text-apricot">
      {measured ? '--space-content-gap' : selected}
    </output>
  </div>
</div>

<style>
  .example { gap: 28px; }
  .permissions {
    --padding: 12px;
    min-height: 320px;
    font-size: 16px;
  }
  button { padding-inline: var(--padding); }
  .choices {
    gap: 2px;
    padding: 4px;
    border-radius: 12px;
    border: 1px solid var(--color-ruling);
    background: var(--color-graphite);
    box-shadow: 0 12px 28px #0005;
  }
  label {
    color: var(--color-ash);
    grid-template-columns: 18px minmax(0, 1fr) 18px;
    gap: 10px;
    padding: var(--padding);
  }
  label:hover { background: var(--color-metal); }
  label:has(:checked) {
    background: var(--color-active);
    color: var(--color-apricot);
  }
  .measured .permissions { min-height: 0; }
  .measured .choices {
    padding: 0;
    border: none;
    background: transparent;
    box-shadow: none;
    gap: 16px;
  }
  .measured label {
    outline: 1px solid var(--color-crossing);
    background: transparent;
    color: var(--color-apricot);
    border-radius: 0;
    gap: 8px;
  }
  .measured .value {
    outline: 1px dashed var(--color-apricot);
    outline-offset: 4px;
  }
  label:has(:focus-visible) {
    outline: 2px solid var(--color-apricot);
    outline-offset: 1px;
  }
  @media (max-width: 830px) {
    .permissions { min-height: 294px; }
  }
  @media (max-width: 520px) {
    .example { gap: 20px; }
    .permissions { --padding: 8px; min-height: 256px; font-size: 14px; }
  }
</style>
