<!-- - [x] in a list -->
<script lang="ts">
  let { checked = false }: { checked?: boolean } = $props()
</script>

<input type="checkbox" {checked} disabled />
