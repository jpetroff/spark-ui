<script lang="ts">
  import { ToggleGroup } from '@spark/toggle-group/svelte.ts'
</script>

<ToggleGroup.Root multiple defaultValue={['bold']} aria-label="Text style">
  <ToggleGroup.Item value="bold" aria-label="Bold"><strong>B</strong></ToggleGroup.Item>
  <ToggleGroup.Item value="italic" aria-label="Italic"><em>I</em></ToggleGroup.Item>
  <span role="separator" aria-orientation="vertical"></span>
  <ToggleGroup.Item value="underline" aria-label="Underline"><u>U</u></ToggleGroup.Item>
</ToggleGroup.Root>
