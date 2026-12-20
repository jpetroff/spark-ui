---
name: spark-ui-documentation
description: Create or refresh concise, progressive Spark UI component docs from React or Svelte source after an API change, new component or local customization. For ordinary UI lookups use spark-ui.
---

# Document a Spark UI component

Work on the requested component and framework. If only answering a question, return the relevant tier without writing files.

## Establish the public surface

- In Spark UI, start at `packages/<slug>/src/react.tsx` or `svelte.ts`. Follow re-exports, inherited types, defaults and the actual composition, including the imported Svelte file. Compare the matching `examples/object`, `parts` and `slots` files where available.
- In an app, read `.spark-ui/spark.json` for framework and alias. Resolve the alias using project configuration and inspect the installed UI entry and its imports. Local code wins over catalog examples. If the code is missing, identify what needs inspection instead of inventing an API.
- Identify the named export, its required inputs, supplied behavior, state owner, and one important constraint. Verify examples against actual types and markup. Distinguish application policy from library behavior.

## Write only the affected tiers

In an app, edit `.spark-ui/components/<slug>/`. Register a new component with `README.md`. Use a short lowercase kebab-case slug. Each page starts with a heading and a one-line descriptive paragraph for discovery.

| File                    | Contents                                                                                                                                          |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `README.md`             | Purpose, one minimal example with the real import, what the assembled export supplies, essential constraint. Aim for 150–300 tokens.              |
| `usage.md`              | When to use it, common state and event wiring, useful combinations and limits. Link relevant guides or examples.                                  |
| `props.md`              | Required inputs, defaults, types and meaningful optional props. Refer to the installed type for inherited details.                                |
| `parts.md` and `css.md` | Use `spark-ui-component-parts` for anatomy, custom markup and styling. Omit unsupported tiers.                                                    |
| `examples/<id>.md`      | One complete, framework-specific example per file. Use `object` for assembled usage, `slots` for custom content and `parts` for custom structure. |

The CLI suggests available follow-ups. Keep deeper material out of the first response. Use React nodes and callbacks or Svelte snippets and events as implemented. Include required stores, providers and labels. Omit demo logging, unrelated options and workspace imports.

In the Spark UI repository, edit the maintained inputs in `packages/llm/` instead of generated output. Update `catalog.md` for the purpose, `recipes.ts` for minimal examples and usage guidance, and the source extraction in `build.ts` or `anatomy.ts` only when a new API shape needs it. Check the registry entry for a new public component. Cover both frameworks unless only one changed.

## Verify

Run `pnpm test:llm` in Spark UI. In an app, run `node .spark-ui/cli.mjs component <slug>` and query each changed tier. Check imports, example types and follow-ups. Confirm a basic request needs no other page. Preserve project guidance, unrelated edits and the update manifest. Report unresolved differences briefly.
