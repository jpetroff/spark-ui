<script lang="ts">
  import { Checkbox } from '@spark/checkbox/svelte.ts'
</script>

<Checkbox.Root defaultChecked name="terms" value="accepted">
  <span data-slot="checkmark">
    <Checkbox.Control>
      <Checkbox.Indicator aria-hidden="true">✓</Checkbox.Indicator>
      <Checkbox.Indicator aria-hidden="true" indeterminate>−</Checkbox.Indicator>
    </Checkbox.Control>
  </span>
  <span>
    <Checkbox.Label>I accept the terms</Checkbox.Label>
    <br />
    <small>You can withdraw consent at any time.</small>
  </span>
  <Checkbox.HiddenInput />
</Checkbox.Root>
