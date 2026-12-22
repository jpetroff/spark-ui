<script lang="ts">
  import { Popover } from '@spark/popover/svelte.ts'
</script>

<Popover>
  {#snippet trigger()}<span role="img" aria-label="About pricing">ⓘ</span>{/snippet}
  {#snippet title()}How billing works{/snippet}
  {#snippet description()}You pay <strong>per seat</strong>, billed monthly.{/snippet}
  {#snippet closeLabel()}Got it{/snippet}
  {#snippet footer()}<a href="#pricing">See all plans</a>{/snippet}
</Popover>
