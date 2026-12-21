<script lang="ts">
  import type { TagProps } from '../svelte.ts'
  import { cn } from '@spark/utils/spark-utils.ts'
  import Root from './tag-root.svelte'
  import Text from './tag-text.svelte'

  let { children, action, parts, class: className, ...props }: TagProps = $props()
</script>

<Root {...props} {...parts?.root} class={cn(className, parts?.root?.class)}>
  <Text {...parts?.text}>{@render children?.()}</Text>
  {@render action?.()}
</Root>
