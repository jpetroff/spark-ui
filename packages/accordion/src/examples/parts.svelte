<script lang="ts">
  import { Accordion } from '@spark/accordion/svelte.ts'
</script>

<Accordion.Root defaultValue={['shipping']} collapsible>
  <Accordion.Item value="shipping">
    <Accordion.ItemTrigger>
      <span data-slot="icon" aria-hidden="true">🚚</span>
      <span data-slot="label">Shipping</span>
      <Accordion.ItemIndicator aria-hidden="true">▾</Accordion.ItemIndicator>
    </Accordion.ItemTrigger>
    <Accordion.ItemContent>
      <p>Orders ship within two business days.</p>
      <a href="#tracking">Track an order</a>
    </Accordion.ItemContent>
  </Accordion.Item>
  <Accordion.Item value="returns">
    <Accordion.ItemTrigger>
      <span data-slot="label">Returns</span>
      <Accordion.ItemIndicator aria-hidden="true">▾</Accordion.ItemIndicator>
    </Accordion.ItemTrigger>
    <Accordion.ItemContent>Return any item within 30 days for a refund.</Accordion.ItemContent>
  </Accordion.Item>
</Accordion.Root>
