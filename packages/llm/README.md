# Spark UI agent CLI

Look up Spark UI components, props and examples in editable Markdown. Queries need Node.js 22.18+ and work offline, even when the project's dependencies aren't installed.

## Install in the consuming app

Choose one row and run both commands from the directory that should own the documentation. Use `--framework svelte` for Svelte. Omit `--agents` to leave agent instructions alone.

| Tool                   | Install                        | Set up React and agent instructions                                         |
| ---------------------- | ------------------------------ | --------------------------------------------------------------------------- |
| npm                    | `npm install -D @spark-ui/llm` | `npm exec --offline --no -- @spark-ui/llm setup --framework react --agents` |
| npx                    | `npm install -D @spark-ui/llm` | `npx --offline --no -- @spark-ui/llm setup --framework react --agents`      |
| pnpm                   | `pnpm add -D @spark-ui/llm`    | `pnpm exec spark-llm setup --framework react --agents`                      |
| Bun                    | `bun add -d @spark-ui/llm`     | `bun run spark-llm setup --framework react --agents`                        |
| bunx                   | `bun add -d @spark-ui/llm`     | `bunx --no-install spark-llm setup --framework react --agents`              |
| Yarn Classic or modern | `yarn add -D @spark-ui/llm`    | `yarn run spark-llm setup --framework react --agents`                       |

For an unpublished build, substitute the path to the packed `.tgz` for `@spark-ui/llm` in the install column only.

Setup creates `.spark-ui/` with the complete catalog for one framework. It reads `aliases.ui` from `components.json`. If that field is absent, set `ui` in `.spark-ui/spark.json` and run the installed CLI's `update` command to replace the `YOUR_UI_ALIAS` placeholders. The framework is fixed for that snapshot.

Commit `.spark-ui/` with your app. Choose an app directory per framework in a monorepo. The installed CLI searches up from the working directory for the nearest setup. Pass `--cwd <app>` to target an app explicitly.

## Ask the local CLI

```sh
node .spark-ui/cli.mjs init
node .spark-ui/cli.mjs list
node .spark-ui/cli.mjs search "date range"
node .spark-ui/cli.mjs component dialog
node .spark-ui/cli.mjs usage dialog
node .spark-ui/cli.mjs parts dialog
node .spark-ui/cli.mjs css dialog
node .spark-ui/cli.mjs props dialog
node .spark-ui/cli.mjs examples dialog
node .spark-ui/cli.mjs example dialog parts
node .spark-ui/cli.mjs guides
node .spark-ui/cli.mjs guide design
node .spark-ui/cli.mjs guide styling
node .spark-ui/cli.mjs guide pattern-dialog
node .spark-ui/cli.mjs info
node .spark-ui/cli.mjs doctor
```

`init` prints instructions and project conventions without writing files. Use `--json` for structured output or `search --full` for every match. Errors exit nonzero. `doctor` reports missing files, unresolved aliases, version mismatches and outstanding conflicts, including intentional deletions.

The catalog includes components you could add. Check the installed source for availability and local changes. The CLI never installs components.

Start with `component <name>` for a minimal example in the selected framework. Stop there for ordinary usage. The suggested commands and JSON `next` list point to available details.

| Question                                                     | Lookup                                                |
| ------------------------------------------------------------ | ----------------------------------------------------- |
| How do I combine controls or manage state?                   | `usage <name>`                                        |
| Which props can I pass?                                      | `props <name>`                                        |
| Which overrides and primitives can I use?                    | `parts <name>`                                        |
| How can I change the markup?                                 | `example <name> parts`                                |
| Which classes, state selectors and tokens apply?             | `css <name>`                                          |
| Which rules apply across components?                         | `guide design`, `guide themes`, `guide accessibility` |
| Which interaction pattern connects this component to a task? | `guide pattern-<name>`                                |

Each catalog component has a pattern guide covering context, problem, forces, solution, component responsibilities, rules, variations, relationships and verification. Start with the component's basic example; follow its pattern when deciding how the interaction fits a larger task. Pattern rules describe application design responsibilities, including behavior the component does not implement automatically.

## Refresh docs with an agent

`setup --agents` and `agents install` install the `spark-ui` lookup skill and three editable authoring skills for both agents. Invoke them with `$skill-name` in Codex or `/skill-name` in Claude Code. For example, after changing a local Dialog, ask `$spark-ui-documentation` to refresh Dialog from the installed entry, then ask `$spark-ui-component-parts` to verify the close trigger, nesting and CSS hooks. Review the resulting Markdown diff.

- [spark-ui-documentation](skills/spark-ui-documentation/SKILL.md) writes basic usage, examples and API guidance from source.
- [spark-ui-component-parts](skills/spark-ui-component-parts/SKILL.md) distinguishes override keys from public components and documents custom layouts.
- [spark-ui-patterns](skills/spark-ui-patterns/SKILL.md) defines a connected pattern format with a Field and Input example. Save project patterns as `guides/pattern-<id>.md` under `.spark-ui/`. Use `search` or `guide pattern-<id>` to retrieve one.

The package ships the plain Markdown skill sources under `skills/`. In the Spark UI repository, edit `packages/llm/skills/` and run `pnpm --filter @spark-ui/llm skills:sync` to refresh both project installations. Run `pnpm test:llm` to verify synchronization and compile the React and Svelte quick starts.

## Maintain the Markdown sources

All component documentation is maintained as plain Markdown under [docs/](docs/README.md). Edit these files directly, including the code inside example fences. For example, [React Dialog](docs/react/components/dialog/README.md) has its own [assembled example](docs/react/components/dialog/examples/object.md), [parts](docs/react/components/dialog/parts.md) and [CSS](docs/react/components/dialog/css.md) pages. [Svelte Dialog](docs/svelte/components/dialog/README.md) has separate framework-specific pages. Its [interaction pattern](docs/shared/guides/pattern-dialog.md) is shared.

```text
docs/
  react/components/<name>/
    README.md
    usage.md
    props.md
    parts.md                 # where supported
    css.md                   # where supported
    examples/<id>.md
  svelte/components/<name>/  # same tiers, Svelte syntax
  react/guides/styling.md
  svelte/guides/styling.md
  shared/
    instructions.md
    guides/
      pattern-<name>.md
      accessibility.md
      composition.md
      design.md
      installation.md
      themes.md
```

| Authoring skill            | Markdown to maintain                                                                         |
| -------------------------- | -------------------------------------------------------------------------------------------- |
| `spark-ui-documentation`   | `docs/<framework>/components/<name>/README.md`, `usage.md`, `props.md`, `examples/*.md`      |
| `spark-ui-component-parts` | `docs/<framework>/components/<name>/parts.md`, `css.md`, `examples/parts.md` where supported |
| `spark-ui-patterns`        | `docs/shared/guides/pattern-<name>.md`                                                       |

`pnpm llm:build` reads the shared and framework Markdown, checks coverage against `registry.json`, and bundles the pages into `dist/react.json` and `dist/svelte.json` for the CLI. Setup writes those pages into the consuming app's `.spark-ui/` directory. The build substitutes `{{framework}}` in shared text; setup resolves `{{ui}}` to the consuming app's UI alias. Leave both placeholders intact in source Markdown.

The build does not extract documentation from TypeScript, CSS, component example files or the styling README. Changes to component implementations and `packages/<name>/src/examples/` do not update these pages automatically. Verify the affected Markdown against the public source after API or styling changes; only `docs/` supplies the published page content. Leave `dist/` to the build.

Every registered component must have basic, usage, props, example and pattern pages. Shared patterns apply to both frameworks; use the selected framework's examples for exact syntax. Utilities without parts or CSS hooks omit those unsupported tiers. `pnpm test:llm` checks Markdown packaging, pattern coverage, guide references, CLI discovery, skill synchronization and quick-start types.

## Customize the reference

Edit `.spark-ui/project.md` for project rules and `instructions.md` for the lookup workflow. Add `components/<name>/README.md` under `.spark-ui/` to register a custom component, `usage.md` for common configurations, `props.md` for props, `parts.md` for custom composition, `css.md` for styling and `examples/<id>.md` for examples. Put guides in `guides/<id>.md`. Use simple names like `date-range`. The first paragraph supplies the list description. Changes apply immediately.

## Maintain the snapshot

Use the installed command from the setup table, replacing `setup --framework react --agents` with one of these commands.

- `agents install` adds a short managed block to project instructions and installs or refreshes the four Spark UI skills for Codex and Claude Code. Existing Claude imports of `AGENTS.md` are respected. Restart the agent session to pick up new instructions.
- `agents remove` removes integrations that Spark installed and that you haven't edited.
- `update --dry-run` previews changes after a package upgrade or alias change.
- `update` refreshes unchanged files and the standalone CLI. It preserves project conventions, local edits, custom files and deliberate deletions. If both sides changed a file, review the copy under `.spark-ui/incoming/`, merge it into the active file and remove the reviewed copy. Search excludes incoming files.

The package manager controls the installed CLI version. Upgrading it leaves the committed snapshot alone until you run `update`. Review executable and instruction changes before committing. Keep `manifest.json` under version control so future updates recognize your edits.
