<!-- One live example or component, optionally held in a pointer or focus state. -->
<script lang="ts">
  import type { Component, Snippet } from 'svelte'
  import type { Attachment } from 'svelte/attachments'
  import Problem from './Problem.svelte'
  import { loadComponent } from '../lib/component'
  import { loadExample } from '../lib/examples'
  import { forceState, mirrored } from '../lib/force-state'

  interface Props {
    example?: string
    component?: string
    exported?: string
    componentProps?: Record<string, unknown>
    force?: string
    target?: string
    /** Replaces the live component with a copy of its markup, which nothing can close or focus. */
    still?: boolean
    children?: Snippet
  }
  let { example, component, exported, componentProps, force, target, still = false, children }: Props = $props()

  const load: Promise<Component<any>> = $derived(
    example ? loadExample(example) : loadComponent(component ?? '', exported),
  )
  let missed = $state(false)
  let picture = $state.raw<Node[]>()

  // Popups find their place within a few frames of opening.
  const settle = 150

  const freeze: Attachment<HTMLElement> = (root) => {
    if (!still) return
    const timer = setTimeout(() => (picture = [...root.cloneNode(true).childNodes]), settle)
    return () => clearTimeout(timer)
  }

  // The part can render later than the example, and Ark can clear a state when it updates.
  const hold: Attachment<HTMLElement> = (root) => {
    if (!force) return
    const apply = () => (missed = !forceState(root, force, target))
    const observer = new MutationObserver(apply)
    observer.observe(root, { childList: true, subtree: true, attributeFilter: mirrored })
    apply()
    return () => observer.disconnect()
  }
</script>

{#await load then Live}
  {#if picture}
    <div class="contents" {@attach (root) => root.replaceChildren(...picture!)}></div>
  {:else}
    <div class="contents" {@attach hold} {@attach freeze}>
      <Live {...componentProps} {children} />
    </div>
  {/if}
  {#if missed}<Problem>Nothing here matches {target ?? 'an interactive element'}.</Problem>{/if}
{:catch error}
  <Problem>{error.message}</Problem>
{/await}
