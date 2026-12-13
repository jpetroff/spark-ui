<script lang="ts">
  import { Avatar } from '@spark/avatar/svelte.ts'

  const team: { name: string; src?: string }[] = [
    { name: 'Ada Lovelace', src: '/avatars/ada.png' },
    { name: 'Alan Turing' },
    { name: 'Grace Hopper' },
  ]
</script>

<div style="display: flex; gap: 0.5rem">
  {#each team as { name, src } (name)}
    <Avatar
      {name}
      {src}
      parts={{
        root: { title: name, onStatusChange: ({ status }) => console.log(name, status) },
        image: { loading: 'lazy' },
      }}
    />
  {/each}
</div>
