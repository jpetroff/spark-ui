# SignaturePad / slots

Supply custom content.

```svelte
<script lang="ts">
  import { SignaturePad } from '{{ui}}/signature-pad'
  import { Field } from '{{ui}}/field'
</script>

<Field>
  {#snippet label()}<span aria-hidden="true">✍</span> Signature of the tenant{/snippet}
  <SignaturePad>
    {#snippet clearIcon()}⟲{/snippet}
  </SignaturePad>
</Field>
```
