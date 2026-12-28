<!-- Renders Markdown with the elements in elements/index.ts. -->
<script lang="ts">
  import SvelteMarkdown from '@humanspeak/svelte-markdown'
  import { markedFootnote } from '@humanspeak/svelte-markdown/extensions/footnote'
  import './prose.css'
  import { renderers } from './elements'
  import { callouts } from './lib/callouts'
  import { separateTags } from './lib/separate-tags'

  interface Props {
    source: string
    headerIds?: boolean
    /** Inside another page: no lead paragraph. */
    nested?: boolean
  }
  let { source, headerIds = true, nested = false }: Props = $props()

  const extensions = [callouts, markedFootnote()]
</script>

<div class={nested ? 'flow' : 'prose'}>
  <SvelteMarkdown source={separateTags(source)} {extensions} {renderers} options={{ headerIds }} />
</div>
