<script lang="ts">
  import { Editable } from '@spark/editable/svelte.ts'
  import { Field } from '@spark/field/svelte.ts'
</script>

<Field>
  {#snippet label()}<span aria-hidden="true">📄</span> Document title{/snippet}
  <Editable parts={{ root: { defaultValue: 'Quarterly report' } }} />
</Field>
