<!-- Editable composition. See the public component index for its documented prop API and usage. -->
<script lang="ts">
  import IconX from '@tabler/icons-svelte-runes/icons/x'
  import type { FieldProps } from '../svelte.ts'
  import { Field } from './ark/index.ts'
  import { Button } from '@spark/button/svelte.ts'
  import { untrack } from 'svelte'

  let {
    label,
    helperText,
    errorText,
    startIcon,
    endIcon,
    clearable = false,
    clearLabel = 'Clear',
    clearIcon,
    endSlot,
    parts = {},
  }: FieldProps = $props()

  const hasValue = (value: unknown) => value != null && String(value) !== ''
  let inputRef = $state<HTMLElement | null>(null)
  // Seeds the uncontrolled state once; later edits arrive through oninput.
  let typed = $state(untrack(() => hasValue(parts.input?.value)))
  const filled = $derived(parts.input?.value !== undefined ? hasValue(parts.input.value) : typed)
  const blocked = $derived(
    parts.root?.disabled || parts.root?.readOnly || parts.input?.disabled || parts.input?.readonly,
  )

  function oninput(event: Event & { currentTarget: EventTarget & HTMLInputElement }) {
    typed = event.currentTarget.value !== ''
    parts.input?.oninput?.(event)
  }

  function clear() {
    if (!(inputRef instanceof HTMLInputElement)) return
    // The native setter plus an input event looks like an ordinary edit to bindings and forms.
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set?.call(inputRef, '')
    inputRef.dispatchEvent(new Event('input', { bubbles: true }))
    inputRef.focus()
  }

  // Icons ignore pointer events, so clicks on them and on the padding land on the box.
  function focusControl(event: MouseEvent & { currentTarget: HTMLDivElement }) {
    parts.control?.onmousedown?.(event)
    if (event.defaultPrevented || event.target !== event.currentTarget) return
    const control = event.currentTarget.querySelector<HTMLElement>('input, textarea, select')
    if (!control || control.matches(':disabled')) return
    event.preventDefault()
    control.focus()
  }
</script>

<Field.Root {...parts.root}>
  <Field.Label {...parts.label}>
    {@render label()}
    <Field.RequiredIndicator {...parts.requiredIndicator} />
  </Field.Label>
  <div
    data-scope="field"
    data-part="control"
    data-clearable={clearable ? '' : undefined}
    {...parts.control}
    class={['spark-field-control', parts.control?.class]}
    onmousedown={focusControl}
  >
    {#if startIcon}<span data-slot="icon" aria-hidden="true">{@render startIcon()}</span>{/if}
    <Field.Input {...parts.input} bind:ref={inputRef} {oninput} />
    {#if endIcon}<span data-slot="icon" aria-hidden="true">{@render endIcon()}</span>{/if}
    {#if clearable && filled && !blocked}
      <Button.Root variant="inline" backdrop data-icon-only="" aria-label={clearLabel} title={clearLabel} onclick={clear}>
        <span data-slot="icon" aria-hidden="true">{#if clearIcon}{@render clearIcon()}{:else}<IconX />{/if}</span>
      </Button.Root>
    {/if}
    {@render endSlot?.()}
  </div>
  {#if helperText}
    <Field.HelperText {...parts.helperText}>{@render helperText()}</Field.HelperText>
  {/if}
  {#if errorText}
    <Field.ErrorText {...parts.errorText}>{@render errorText()}</Field.ErrorText>
  {/if}
</Field.Root>
