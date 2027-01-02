<script lang="ts">
  import ArrowRight from '@lucide/svelte/icons/arrow-right'
  import ArrowUpRight from '@lucide/svelte/icons/arrow-up-right'
  import FileText from '@lucide/svelte/icons/file-text'
  import FolderOpen from '@lucide/svelte/icons/folder-open'
  import Terminal from '@lucide/svelte/icons/terminal'
  import CopyButton from './docs/elements/CopyButton.svelte'
  import { preferences } from './docs/lib/preferences.svelte'

  const views = [
    { name: 'Ask the reference', icon: Terminal },
    { name: 'Browse files', icon: FolderOpen },
  ]
  const lookups = [
    { question: 'How do I use Dialog?', command: 'component dialog', file: 'components/dialog/README.md' },
    { question: 'Which props does it take?', command: 'props dialog', file: 'components/dialog/props.md' },
    { question: 'When should I use a dialog?', command: 'guide pattern-dialog', file: 'guides/pattern-dialog.md' },
  ]
  const files = ['project.md', ...lookups.map(item => item.file)]
  let view = $state(views[0].name)
  let lookup = $state.raw(lookups[0])
  let file = $state(files[0])
  let source = $state<HTMLElement>()
  const browsing = $derived(view === views[1].name)
  const page = $derived(browsing ? file : lookup.file)
  const command = $derived(`node .spark-ui/cli.mjs ${lookup.command}`)
  const svelte = $derived(preferences.framework === 'svelte')
</script>

<section class="split ready" id="ai-ready" aria-labelledby="ai-title">
  <div class="intro">
    <h2 id="ai-title">AI ready</h2>
    <p>
      Your agent can read your components, including local edits.
      With <code>.spark-ui/</code>, it can look up project rules and {svelte ? 'Svelte' : 'React'} examples offline.
    </p>
    <a href="/docs/guides/ai-readiness">Set up the reference <ArrowUpRight size={19} /></a>
  </div>

  <div class="demo">
    <fieldset class="views">
      <legend class="sr-only">Explore the offline reference</legend>
      {#each views as { name, icon: Icon }}
        <label>
          <input type="radio" name="reference-view" value={name} bind:group={view} />
          <Icon size={18} />{name}
        </label>
      {/each}
    </fieldset>

    {#if browsing}
      <fieldset class="files">
        <legend><FolderOpen size={17} /> .spark-ui/</legend>
        {#each files as path}
          <label>
            <input type="radio" name="reference-file" value={path} bind:group={file} />
            <FileText size={16} />{path}
          </label>
        {/each}
      </fieldset>
    {:else}
      <fieldset class="questions">
        <legend class="sr-only">Questions about Dialog</legend>
        {#each lookups as item}
          <label>
            <input type="radio" name="reference-question" value={item} bind:group={lookup} />
            {item.question}
            {#if lookup === item}<ArrowRight size={19} />{/if}
          </label>
        {/each}
      </fieldset>
    {/if}

    <figure>
      <figcaption>
        {#if browsing}
          <FileText size={16} /><code>.spark-ui/{file}</code>
        {:else}
          <span aria-hidden="true">$</span>
          <code bind:this={source}>node .spark-ui/cli.mjs <span class="inline-block">{lookup.command}</span></code>
          <CopyButton text={command} what="Lookup command" {source} />
        {/if}
      </figcaption>
      <div class="excerpt" aria-live="polite" aria-atomic="true">
        {#key page}
          {#if page === 'project.md'}
            <strong>Example project rules</strong>
            <ul>
              <li>Use one default button per view.</li>
              <li>Give every icon-only button an accessible name.</li>
              <li>Use <code>--color-text-danger</code> for error messages.</li>
            </ul>
          {:else if page === 'components/dialog/README.md'}
            <strong>Dialog</strong>
            <p>Request a decision in a modal. Supply a title, an accessible close action and a trigger that can regain focus.</p>
            <pre><code>{svelte
              ? '<Dialog trigger="Edit">\n  {#snippet title()}Edit profile{/snippet}\n  Update your details.\n</Dialog>'
              : '<Dialog title="Edit profile" trigger="Edit">\n  Update your details.\n</Dialog>'}</code></pre>
          {:else if page === 'components/dialog/props.md'}
            <strong>Dialog props</strong>
            <p>Check <code>DialogProps</code> in your installed component for the complete local API.</p>
            <dl>
              <dt>title</dt><dd>{svelte ? 'Snippet' : 'ReactNode'} · required</dd>
              <dt>description</dt><dd>{svelte ? 'Snippet' : 'ReactNode'}</dd>
              <dt>trigger</dt><dd>{svelte ? "string | Snippet<[PropsFn<'button'>]>" : 'ReactNode'}</dd>
            </dl>
          {:else}
            <strong>Resolve a decision and return to the task</strong>
            <p>A person opens a short task that interrupts the current page.</p>
            <p>Open from a named trigger, explain the decision, offer completion and cancellation, then return focus appropriately.</p>
          {/if}
        {/key}
      </div>
    </figure>
  </div>
</section>

<style>
  .ready {
    background: var(--color-carbon);
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  }
  .ready > div { padding-block: 56px; }
  .intro { align-content: center; }
  .intro p {
    margin-block: 24px;
    max-width: 37ch;
    font-size: clamp(18px, 1.55vw, 20px);
  }
  .intro code { color: var(--color-mist); font-size: 0.94em; }
  a, label, .files legend, figcaption {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  a { width: fit-content; color: var(--color-spark); font-weight: 550; gap: 6px; }
  a:hover { text-decoration: underline; text-underline-offset: 4px; }
  .demo { font-size: 16px; }
  fieldset { min-width: 0; }
  .views {
    display: flex;
    gap: 32px;
    border-bottom: 1px solid var(--color-crossing);
  }
  label {
    position: relative;
    min-height: 44px;
    color: var(--color-ash);
  }
  label input { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; cursor: pointer; }
  label:hover { color: var(--color-chalk); }
  label:has(:checked) { color: var(--color-spark); }
  label:has(:focus-visible) { outline: 2px solid var(--color-spark); outline-offset: 2px; }
  .views label { font-weight: 550; min-height: 48px; }
  .views label:has(:checked) {
    background: linear-gradient(currentColor 0 0) bottom / 100% 2px no-repeat;
  }
  .questions { padding-block: 16px 24px; }
  .questions label { padding-inline: 16px; justify-content: space-between; font-size: 18px; min-height: 56px; }
  .questions label:hover, .files label:hover { background: var(--color-slab); }
  .questions label:has(:checked), .files label:has(:checked) { background: var(--color-active); }
  .files, figcaption, dl { font: 14px/1.5 var(--font-mono); }
  .files { margin-block: 16px 24px; padding-left: 26px; }
  .files legend { margin-left: -26px; margin-bottom: 4px; }
  .files label { padding-inline: 10px; min-height: 36px; overflow-wrap: anywhere; }
  .files label::before {
    content: '';
    position: absolute;
    left: -18px;
    bottom: 50%;
    width: 18px;
    height: 100%;
    border: solid var(--color-crossing);
    border-width: 0 0 1px 1px;
    border-bottom-left-radius: var(--radius-control);
  }
  .files label:first-of-type::before { height: 50%; }
  figure {
    border: 1px solid var(--color-ruling);
    border-radius: var(--radius-control);
    background: var(--color-jet);
  }
  figcaption {
    border-radius: var(--radius-control) var(--radius-control) 0 0;
    padding: 8px 10px 8px 18px;
    min-height: 49px;
    background: var(--color-slab);
    border-bottom: 1px solid var(--color-ruling);
  }
  figcaption code { flex: 1; overflow-wrap: anywhere; }
  figcaption span { color: var(--color-spark); }
  .excerpt { padding: 18px; min-height: 224px; overflow-wrap: anywhere; }
  strong { display: block; font-size: 19px; font-weight: 550; margin-bottom: 4px; }
  .excerpt p { max-width: none; }
  ul { color: var(--color-ash); list-style: disc; padding-left: 18px; }
  li { margin-top: 10px; }
  li::marker, li code { color: var(--color-mist); }
  pre, dl { margin-top: 16px; font-size: 14px; color: var(--color-mist); }
  pre { white-space: pre-wrap; }
  dl { display: grid; grid-template-columns: auto 1fr; column-gap: 24px; }
  dt { color: var(--color-chalk); }
  @media (max-width: 830px) {
    .ready { grid-template-columns: minmax(0, 1fr); }
    .ready > div { padding-block: 32px; }
    .intro p { max-width: 50ch; margin-block: 16px; }
    .ready .demo { padding-top: 0; }
  }
  @media (max-width: 520px) {
    .views { gap: 16px; font-size: 14px; }
    .views label { gap: 6px; }
    .questions label { font-size: 16px; padding-inline: 10px; min-height: 44px; }
    .files, figcaption, pre, dl { font-size: 12px; }
    .files label { min-height: 44px; }
    figcaption { padding-inline: 12px 4px; gap: 6px; }
    .excerpt { padding: 12px; min-height: 232px; }
  }
</style>
