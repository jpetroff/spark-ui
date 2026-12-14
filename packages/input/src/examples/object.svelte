<script lang="ts">
  import { Input } from '@spark/input/svelte.ts'
</script>

<Input
  aria-label="Username"
  name="username"
  value="ada"
  autocomplete="username"
  clearable
  clearLabel="Clear username"
  parts={{ control: { class: 'username-box' } }}
  oninput={(event) => console.log(event.currentTarget.value)}
/>
