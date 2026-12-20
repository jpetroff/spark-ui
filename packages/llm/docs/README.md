# Documentation sources

These Markdown files are the maintained source for the Spark UI agent reference. Edit them directly and commit the changes.

- [React components](react/components/dialog/README.md) live in `react/components/<name>/`.
- [Svelte components](svelte/components/dialog/README.md) live in `svelte/components/<name>/`.
- [Shared guides and patterns](shared/guides/design.md) live in `shared/guides/`.
- Framework-specific styling guidance lives in [React](react/guides/styling.md) and [Svelte](svelte/guides/styling.md).

Each component has `README.md`, `usage.md`, `props.md` and an `examples/` directory. Include `parts.md`, `css.md` and `examples/parts.md` when supported. Each registered component also has a shared `guides/pattern-<name>.md` page.

Example pages contain complete code inside Markdown fences. They are maintained here independently of `packages/<name>/src/examples/`. Check the public component source when editing API, anatomy, styling or examples.

Keep `{{ui}}` in imports for setup to resolve to the consuming app's UI alias. Shared pages may use `{{framework}}`, which the build replaces with `react` or `svelte`. The rest of each page is packaged as written.

The build combines `shared/` with the selected framework directory. Paths below those directories become paths in the consuming app's `.spark-ui/`. Keep each path in one source directory; duplicate shared and framework pages are rejected. This README explains maintenance and is not included in app snapshots.

From the repository root, run `pnpm llm:build` to package the Markdown or `pnpm test:llm` to build and verify it. See the [package README](../README.md) for CLI usage and the three authoring skills. Generated JSON under `dist/` is a distribution artifact.
