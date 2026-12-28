<!-- ![Alternative text](/path.png "Caption") -->
<script lang="ts">
  let { href = '', title, text = '' }: { href?: string; title?: string; text?: string } = $props()
</script>

{#if title}
  <figure>
    <img src={href} alt={text} loading="lazy" />
    <figcaption>{title}</figcaption>
  </figure>
{:else}
  <img src={href} alt={text} loading="lazy" />
{/if}
