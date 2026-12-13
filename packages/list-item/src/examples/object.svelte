<script lang="ts">
  import { ListItem } from '@spark/list-item/svelte.ts'
</script>

<ListItem
  label="Show hidden files"
  description="Includes dotfiles"
  shortcut="⇧⌘."
  checkbox
  checked
  parts={{ root: { class: 'menu-row' }, description: { class: 'muted' } }}
/>
