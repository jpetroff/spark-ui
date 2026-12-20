# EnvironmentProvider / basic

Minimal usage.

```svelte
<script lang="ts">
  import { EnvironmentProvider } from '{{ui}}/environment'
</script>

<EnvironmentProvider value={() => document}><button type="button">Continue</button></EnvironmentProvider>
```
