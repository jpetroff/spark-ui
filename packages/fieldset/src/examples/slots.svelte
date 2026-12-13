<script lang="ts">
  import { Checkbox } from '@spark/checkbox/svelte.ts'
  import { Fieldset } from '@spark/fieldset/svelte.ts'
</script>

{#snippet updates()}Product updates{/snippet}
{#snippet security()}Security alerts{/snippet}

<Fieldset>
  {#snippet legend()}Notifications <small>(optional)</small>{/snippet}
  {#snippet helperText()}Change these any time in <a href="#settings">settings</a>.{/snippet}
  <Checkbox label={updates} />
  <Checkbox label={security} parts={{ root: { defaultChecked: true } }} />
</Fieldset>
