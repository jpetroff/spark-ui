<script lang="ts">
  import { SignaturePad } from '@spark/signature-pad/svelte.ts'
  import { Field } from '@spark/field/svelte.ts'
</script>

{#snippet label()}Initials{/snippet}

<Field {label}>
  <SignaturePad
    clearLabel="Clear initials"
    parts={{
      root: {
        drawing: { size: 2, fill: '#1d4ed8' },
        onDrawEnd: ({ paths }) => console.log(paths.length, 'strokes'),
      },
      control: { style: 'block-size: 6rem' },
    }}
  />
</Field>
