<!--
  Markdown page with two tags of our own. Give each tag its own line, with blank lines around it.

  <preview example="button/slots" />   the live component from that package's examples
  <tabs> … </tabs>                     React and Svelte tabs for the tsx and svelte fences
-->
<script lang="ts">
  import { onMount } from 'svelte'
  import SvelteMarkdown, { type HtmlSnippetProps } from '@humanspeak/svelte-markdown'
  import CodeTabs from './CodeTabs.svelte'
  import SparkPreview from './SparkPreview.svelte'

  let { source }: { source: string } = $props()

  // The page renders after the browser has already looked for the #heading in the URL.
  onMount(() => {
    document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView()
  })
</script>

<div class="prose">
  <SvelteMarkdown {source}>
    {#snippet html_preview({ attributes }: HtmlSnippetProps)}
      <SparkPreview example={String(attributes?.example ?? '')} />
    {/snippet}
    {#snippet html_tabs({ children }: HtmlSnippetProps)}
      <CodeTabs {children} />
    {/snippet}
  </SvelteMarkdown>
</div>

<style>
  /* Child selectors keep these rules out of the live previews. */
  .prose > :global(* + *) { margin-top: 20px; }
  .prose > :global(p), .prose > :global(ul), .prose > :global(ol) { max-width: 65ch; }
  .prose > :global(h1) { font-size: clamp(32px, 3vw, 44px); }
  .prose > :global(h2) { margin-top: 48px; font-size: 28px; }
  .prose > :global(h3) { margin-top: 36px; font-size: 21px; font-weight: 500; line-height: 1.3; }
  .prose > :global(:is(h1, h2, h3)) { scroll-margin-top: 24px; }
  .prose > :global(:is(ul, ol)) { padding-left: 24px; color: var(--color-ash); }
  .prose > :global(ul) { list-style: disc; }
  .prose > :global(ol) { list-style: decimal; }
  .prose > :global(:is(ul, ol) li + li) { margin-top: 8px; }
  .prose > :global(blockquote) { padding-left: 20px; border-left: 1px solid var(--color-crossing); }
  .prose > :global(hr) { margin-block: 40px; border-color: var(--color-ruling); }
  .prose > :global(table) { display: block; overflow-x: auto; font-size: 16px; }
  .prose > :global(table :is(th, td)) {
    padding: 12px 24px 12px 0;
    border-bottom: 1px solid var(--color-ruling);
    text-align: left;
    vertical-align: top;
  }
  .prose > :global(:is(p, ul, ol, blockquote, table) a) {
    color: var(--color-chalk);
    text-decoration: underline;
    text-underline-offset: 4px;
  }
  .prose > :global(:is(p, ul, ol, blockquote, table) a:hover) { color: var(--color-spark); }
  .prose > :global(:is(p, ul, ol, blockquote, table) code) {
    font: 0.88em var(--font-mono);
    color: var(--color-chalk);
  }
  .prose :global(pre:not([data-preview] *)) {
    padding: 20px;
    overflow-x: auto;
    border: 1px solid var(--color-ruling);
    background: var(--color-jet);
    font: 14px/1.6 var(--font-mono);
  }
  .prose :global(pre:not([data-preview] *) code) { font: inherit; }
</style>
