<script lang="ts">
  import { Checkbox } from '@spark/checkbox/svelte.ts'
  import { Fieldset } from '@spark/fieldset/svelte.ts'
</script>

<Fieldset>
  {#snippet legend()}Notifications <small>(optional)</small>{/snippet}
  {#snippet helperText()}Change these any time in <a href="#settings">settings</a>.{/snippet}
  <Checkbox>Product updates</Checkbox>
  <Checkbox parts={{ root: { defaultChecked: true } }}>Security alerts</Checkbox>
</Fieldset>
