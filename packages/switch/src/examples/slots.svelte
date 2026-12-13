<script lang="ts">
  import { Switch } from '@spark/switch/svelte.ts'
</script>

<Switch>
  {#snippet label()}<span aria-hidden="true">📶</span> Wi-Fi <small>(Home network)</small>{/snippet}
</Switch>
