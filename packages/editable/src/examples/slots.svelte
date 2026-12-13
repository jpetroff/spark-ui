<script lang="ts">
  import { Editable } from '@spark/editable/svelte.ts'
</script>

<Editable parts={{ root: { defaultValue: 'Quarterly report' } }}>
  {#snippet label()}<span aria-hidden="true">📄</span> Document title{/snippet}
</Editable>
