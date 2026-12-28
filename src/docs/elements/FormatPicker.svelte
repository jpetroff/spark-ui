<!-- Color notation for every palette and token table on the page. -->
<script lang="ts">
  import { colorFormats } from '../lib/color'
  import { preferences } from '../lib/preferences.svelte'

  const group = $props.id()
</script>

<fieldset>
  <legend class="spark-visually-hidden">Color format</legend>
  {#each colorFormats as format}
    <label>
      <input
        class="spark-visually-hidden"
        type="radio"
        name={group}
        value={format}
        checked={preferences.colorFormat === format}
        onchange={() => (preferences.colorFormat = format)}
      />
      {format}
    </label>
  {/each}
</fieldset>

<style>
  fieldset { display: flex; flex-wrap: wrap; gap: 4px 20px; }
  label {
    position: relative;
    padding-block: 6px;
    border-bottom: 2px solid transparent;
    color: var(--color-faint);
    font: 500 14px/20px var(--font-sans);
    cursor: pointer;
  }
  label:hover { color: var(--color-chalk); }
  label:has(:checked) { border-color: var(--color-spark); color: var(--color-chalk); }
  label:has(:focus-visible) { outline: 2px solid var(--color-spark); outline-offset: 4px; }
</style>
