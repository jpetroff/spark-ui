<!-- <contrast text="color-text-primary" surface="color-background-layer-1" /> -->
<script lang="ts">
  import Problem from './Problem.svelte'
  import Token from './Token.svelte'
  import { contrast, parseCssColor } from '../lib/color'
  import { isColor, isToken, resolveToken, tokenName } from '../lib/theme'

  let { attributes = {} }: { attributes?: Record<string, string> } = $props()

  const text = $derived(tokenName(attributes.text ?? ''))
  const surface = $derived(tokenName(attributes.surface ?? 'color-background-layer-0'))
  const valid = $derived([text, surface].every((name) => isColor(name) && isToken(name)))
  let root = $state<HTMLElement>()

  const ratio = $derived.by(() => {
    if (!root) return
    const color = parseCssColor(resolveToken(text, root))
    const behind = parseCssColor(resolveToken(surface, root))
    // A ratio needs an opaque surface.
    if (color && behind && behind[3] === 1) return contrast(color, behind)
  })
  const verdicts = $derived(
    ratio && [
      { label: 'Text', pass: ratio >= 4.5, level: ratio >= 7 ? 'AAA' : 'AA' },
      { label: 'Large text and icons', pass: ratio >= 3, level: ratio >= 4.5 ? 'AAA' : 'AA' },
    ],
  )
</script>

{#if valid}
  <div class="contrast" data-layout={attributes['data-layout']} bind:this={root}>
    <div class="sample" style:background="var(--{surface})" style:color="var(--{text})">
      <span>Aa</span> The quick brown fox
    </div>
    <div class="facts">
      <div class="pair"><Token name={text} /> on <Token name={surface} /></div>
      {#if ratio && verdicts}
        <!-- Rounded down, so 4.49 never reads as a pass. -->
        <strong>{(Math.floor(ratio * 100) / 100).toFixed(2)}:1</strong>
        <ul>
          {#each verdicts as { label, pass, level }}
            <li class:pass>{label}: {pass ? `passes ${level}` : 'fails AA'}</li>
          {/each}
        </ul>
      {:else if root}
        <span>{surface} is translucent, so its contrast depends on what is behind it.</span>
      {/if}
    </div>
  </div>
{:else}
  <Problem>Contrast needs two color tokens: text “{text}” and surface “{surface}”.</Problem>
{/if}

<style>
  .contrast {
    display: grid;
    grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
    border: 1px solid var(--color-ruling);
    border-radius: var(--radius-site);
    font-size: 15px;
    line-height: 1.5;
  }
  .sample {
    display: grid;
    align-content: center;
    border-radius: var(--radius-site) 0 0 var(--radius-site);
    gap: 4px;
    padding: 24px;
    font-family: var(--font-family-ui);
  }
  .sample span { font-size: 36px; line-height: 1.1; }
  .facts { display: grid; gap: 8px; padding: 20px 24px; border-left: 1px solid var(--color-ruling); }
  .pair { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
  strong { color: var(--color-chalk); font-size: 21px; font-weight: 500; }
  li { color: var(--color-text-danger); }
  li.pass { color: var(--color-text-success); }
  @media (max-width: 830px) {
    .contrast { grid-template-columns: minmax(0, 1fr); }
    .sample { border-radius: var(--radius-site) var(--radius-site) 0 0; }
    .facts { border-top: 1px solid var(--color-ruling); border-left: 0; }
  }
</style>
