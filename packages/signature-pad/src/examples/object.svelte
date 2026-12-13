<script lang="ts">
  import { SignaturePad } from '@spark/signature-pad/svelte.ts'
</script>

{#snippet label()}Initials{/snippet}

<SignaturePad
  {label}
  clearLabel="Clear initials"
  parts={{
    root: {
      drawing: { size: 2, fill: '#1d4ed8' },
      onDrawEnd: ({ paths }) => console.log(paths.length, 'strokes'),
    },
    control: { style: 'block-size: 6rem' },
  }}
/>
