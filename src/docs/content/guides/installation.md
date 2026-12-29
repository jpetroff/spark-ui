# Installation

Spark UI isn’t a runtime dependency. The shadcn CLI copies component source into your project, and from then on the code is yours.

## Before you start

- A React or Svelte project with a `components.json`. Run `shadcn init` if you don’t have one.
- `shadcn` 4.7.0 or later. Earlier versions put files in the wrong folder.
- Tailwind is optional.

## Set up

<steps>

1. **Add the registry**

   Svelte projects use the same file. Keep `"tsx": true` in both.

   ```json title="components.json"
   {
     "registries": {
       "@spark": "https://YOUR_HOST/r/{name}.json"
     }
   }
   ```

2. **Install a theme**

   Choose `modern` or `default`. See [Themes](/docs/guides/themes) for the difference.

   ```bash
   pnpm dlx shadcn@latest add @spark/spark-theme-modern
   ```

3. **Import the theme once**

   Use your global stylesheet, so popups rendered outside your app’s root get the tokens too.

   ```css title="app.css"
   @import './components/css/modern/index.css';
   ```

4. **Add a component**

   Every name ends in its framework.

   ```bash
   pnpm dlx shadcn@latest add @spark/button-react
   ```

</steps>

## Use a component

<tabs>

```tsx
import { Button } from '@/components/ui/button'

export function Toolbar() {
  return <Button onClick={save}>Save changes</Button>
}
```

```svelte
<script lang="ts">
  import { Button } from '@/components/ui/button'
</script>

<Button onclick={save}>Save changes</Button>
```

</tabs>

## What you get

<files>

- components
  - ui
    - button
      - **index.tsx**
      - styles.css
      - react
      - common
    - \_spark
  - css
    - modern
      - index.css
      - **tokens.css**

</files>

- `index.tsx` (`index.ts` in Svelte) is the component’s public API. Change props, defaults and markup here first.
- `styles.css` holds behavior: positioning, stacking and hidden content. Keep it.
- `css/` holds the look. Edit it as described in [Themes](/docs/guides/themes).
- `_spark/` holds code that components share.

## Use with Tailwind

Declare the layer order before any component CSS loads. Utilities then override Spark’s styles.

```css title="app.css"
@layer theme, base, spark.tokens, spark.base, spark.components, components, utilities;
@import 'tailwindcss';
@import './components/css/modern/index.css';
@import './components/css/modern/tailwind.css';
```

## Update

Run `add` again for the same component. The CLI asks before it overwrites a file you changed, and it leaves themes alone. Commit first, so you can review the difference.
