<script lang="ts">
  import { Tooltip } from '@spark/tooltip/svelte.ts'
</script>

<Tooltip>
  {#snippet content()}<strong>Beta</strong> — this feature may change.{/snippet}
  <span aria-hidden="true">ⓘ</span> Beta
</Tooltip>
