<script lang="ts">
  import { Toggle } from '@spark/toggle/svelte.ts'
</script>

{#snippet mute()}Mute{/snippet}

<Toggle
  children={mute}
  parts={{
    root: { defaultPressed: true, onPressedChange: (pressed) => console.log(pressed), class: 'mute' },
  }}
/>
