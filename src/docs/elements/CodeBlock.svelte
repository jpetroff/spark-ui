<!-- Code fence: ```tsx title="app.tsx" {2,4-6} -->
<script lang="ts">
  import type { ThemedToken } from 'shiki/core'
  import CopyButton from './CopyButton.svelte'
  import { parseFence } from '../lib/fence'
  import { highlight } from '../lib/highlight'

  let { lang = '', text }: { lang?: string; text: string } = $props()

  /** Longer blocks start collapsed. */
  const longest = 20

  const fence = $derived(parseFence(lang))
  const plain = $derived(text.split('\n'))
  const collapsible = $derived(plain.length > longest)
  let expanded = $state(false)
  let code = $state<HTMLElement>()
  let colored = $state.raw<ThemedToken[][]>()

  // Plain text shows until the grammar arrives, on the same lines, so nothing moves.
  $effect(() => {
    let current = true
    colored = undefined
    highlight(text, fence.lang)
      .then((lines) => current && (colored = lines))
      .catch(() => {})
    return () => (current = false)
  })

  function change(line: string) {
    if (fence.lang !== 'diff') return
    return line.startsWith('+') ? 'added' : line.startsWith('-') ? 'removed' : undefined
  }
</script>

<figure data-lang={fence.lang}>
  {#if fence.title}<figcaption>{fence.title}</figcaption>{/if}
  <div class="body" class:collapsed={collapsible && !expanded}>
    <!-- Scrollable code has to be reachable by keyboard. -->
    <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
    <pre tabindex="0" aria-label={fence.title || 'Code'}><code bind:this={code}
        >{#each plain as line, index (index)}<span
            class={['line', change(line), fence.lines.has(index + 1) && 'marked']}
            >{#if colored?.[index]}{#each colored[index] as token, i (i)}<span
                  style:color={token.color}>{token.content}</span
                >{/each}{:else}{line}{/if}{'\n'}</span
          >{/each}</code
      ></pre>
    <div class="copy"><CopyButton {text} source={code} /></div>
  </div>
  {#if collapsible}
    <button type="button" aria-expanded={expanded} onclick={() => (expanded = !expanded)}>
      {expanded ? 'Show less' : `Show all ${plain.length} lines`}
    </button>
  {/if}
</figure>

<style>
  figure {
    --code-foreground: var(--color-chalk);
    --code-token-comment: var(--color-faint);
    --code-token-constant: var(--color-info-175);
    --code-token-string: var(--color-secondary-175);
    --code-token-string-expression: var(--color-secondary-175);
    --code-token-keyword: var(--color-mist);
    --code-token-parameter: var(--color-chalk);
    --code-token-function: var(--color-spark);
    --code-token-punctuation: var(--color-ash);
    --code-token-link: var(--color-secondary-175);
    --code-token-inserted: var(--color-text-success);
    --code-token-deleted: var(--color-text-danger);
    --code-token-changed: var(--color-text-warning);
    min-width: 0;
    border-radius: var(--radius-site);
    border: 1px solid var(--color-ruling);
    background: var(--color-jet);
  }
  figcaption {
    padding: 10px 20px;
    border-bottom: 1px solid var(--color-ruling);
    color: var(--color-ash);
    font: 13px/1.5 var(--font-mono);
  }
  .body { position: relative; }
  pre, .copy, figure > button { border-radius: var(--radius-site); }
  pre {
    padding-block: 18px;
    overflow-x: auto;
    color: var(--color-chalk);
    font: 14px/1.6 var(--font-mono);
    tab-size: 2;
  }
  pre:focus-visible { outline-offset: -2px; }
  code {
    display: block;
    width: max-content;
    min-width: 100%;
    font: inherit;
  }
  .line {
    display: block;
    padding-inline: 20px 56px;
    border-left: 2px solid transparent;
  }
  .marked { border-color: var(--color-spark); background: var(--color-graphite); }
  .added { background: color-mix(in srgb, var(--color-background-success) 55%, transparent); }
  .removed { background: color-mix(in srgb, var(--color-background-danger) 55%, transparent); }
  .copy {
    position: absolute;
    top: 12px;
    right: 10px;
    background: var(--color-jet);
  }
  .collapsed pre {
    max-height: 19em;
    overflow-y: hidden;
    mask-image: linear-gradient(black 60%, transparent);
  }
  figure > button {
    width: 100%;
    padding: 10px 20px;
    border-top: 1px solid var(--color-ruling);
    color: var(--color-ash);
    font-size: 14px;
    text-align: left;
  }
  figure > button:hover { color: var(--color-spark); }
  figure > button:focus-visible { outline-offset: -2px; }
</style>
