<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/spark-logo-dark.svg" />
  <img src=".github/assets/spark-logo-light.svg" alt="Spark UI logo" height="72" />
</picture>

# Spark UI

A pnpm workspace for React and Svelte components distributed as source through a [shadcn registry](https://ui.shadcn.com/docs/registry). Components live in source directories and share the root project dependencies and TypeScript aliases. Consumers copy components into their own codebase with the shadcn CLI.

## Getting started

Use Node.js 22.18+ and pnpm 12.16.1 (pinned in `package.json`). Install pnpm using the [official installation instructions](https://pnpm.io/installation) if it is unavailable.

```sh
pnpm install
pnpm dev        # Landing page and registry: http://localhost:5173
pnpm storybook  # Component documentation: http://localhost:6006
pnpm display    # Internal display bench: http://localhost:5174
```

`make` lists every command. The repository contains four parts:

| Part            | Source                          | Develop          | Build                                        | Audience                 |
| --------------- | ------------------------------- | ---------------- | -------------------------------------------- | ------------------------ |
| Landing page    | `src/`                          | `pnpm dev`       | `pnpm build` → `dist/`                       | Public                   |
| shadcn registry | `registry.json`, `packages/`    | `pnpm dev`       | `pnpm build` → `dist/r/`                     | Public, at `/r/`         |
| Storybook       | `.storybook/`, `packages/*/src` | `pnpm storybook` | `pnpm storybook:build` → `storybook-static/` | Public documentation     |
| Display bench   | `src-display/`                  | `pnpm display`   | None                                         | Internal, for inspection |

The registry always runs and ships with the landing page. Storybook and the display bench don't serve it. All three servers can run at the same time.

## Local documentation for coding agents

[The Spark UI CLI](packages/llm/README.md) installs an editable React or Svelte reference in the consuming app's `.spark-ui/` directory. After setup, run `node .spark-ui/cli.mjs init` from the app. Agent integrations are optional.

Run `pnpm test:llm` to build both catalogs and test local queries, updates and agent instructions. To try the unpublished package, run `pnpm --filter @spark-ui/llm pack` and install the resulting tarball in a consumer app. All component documentation and examples are maintained as plain Markdown in [packages/llm/docs/](packages/llm/docs/README.md), with separate React and Svelte pages and shared guides and patterns. The build packages those files and checks registry coverage. Use the [authoring skills](packages/llm/README.md#refresh-docs-with-an-agent) to update the Markdown after checking changes against the public component source.

## Workspace

```text
.storybook/                  Shared Storybook configuration
packages/
  button/
    tsconfig.json
    src/
      react.tsx              Public React entry point
      svelte.ts              Public Svelte entry point
      styles.css             Functional component stylesheet
      react/button.tsx       Native React implementation
      svelte/button.svelte   Native Svelte implementation
      common/variants.ts     Shared classes, variants, and sizes
      button.stories.tsx      Stories colocated with the component
  utils/                     @spark-ui/utils, shared source utilities
src/                         Public landing page (Svelte, Tailwind)
  docs/content/              Markdown pages served at /docs
src-display/                 Internal display bench (React)
  docs/, fonts/, icons-tabler.tsx  Also used by Storybook; keep them when changing the bench
vite.config.ts               Landing page and registry server
vite.display.config.ts       Display bench server
.storybook/vite.config.ts    Storybook's Vite plugins
vite.shared.ts               Source aliases for all three
components.json              Local shadcn aliases and Tailwind configuration
registry.json                Installable items and their source files
public/r/                    Generated registry JSON (gitignored)
```

Component directories do not need package manifests: local imports use TypeScript source aliases, and registry consumers copy the source. `utils` retains a private workspace manifest for `clsx`; `vendor-tools` isolates the Svelte tooling dependencies. Shared development and framework dependencies belong in the root `package.json`.

TypeScript `paths` provide `@/*` for `src-display/` (the landing page uses relative imports), `@/components/ui/<name>` for component package entry points, and `@/lib/spark-utils` for the shared utility. Vite's `resolve.tsconfigPaths` reads those same mappings, including in Storybook; keep mappings in `tsconfig.json` rather than duplicating them in Vite.

Cross-component implementation imports use `@spark/<name>/…`, which resolves to `packages/<name>/src/…`. For example:

```ts
import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { useFieldContext } from '@spark/field/react/ark/use-field-context.ts'
```

Keep relative imports within the same component's `src` tree, including `../`. The `@spark/<name>/*` mappings are generated in the root `tsconfig.json` from all `packages/<name>/src` directories, including internal dependencies such as Presence. Run `pnpm aliases:sync` after adding or removing a source root; `pnpm aliases:check` detects missing, incorrect, or stale mappings and runs as part of `pnpm check`. Unrelated aliases remain unchanged. Component imports synchronize aliases automatically. Each source directory has a `tsconfig.json` extending `../../tsconfig.json` with `include: ["src"]`, so editors inherit these aliases even for files outside the root project include. These configs provide editor project boundaries; use the root React and Svelte checks for framework-aware validation. Vite derives explicit aliases from the same entries so files outside the root tsconfig's `include` resolve in both the playground and Storybook.

## Website documentation

Every Markdown file in `src/docs/content/` is a page: `guides/themes.md` is served at `/docs/guides/themes`, and `index.md` at `/docs`. `index.json` in the same folder sets their order and labels; `pnpm docs:index` adds new files to it, and `pnpm dev` and `pnpm build` run that first (see [src/README.md](src/README.md)). An empty file shows a placeholder. Links between docs pages load only the new page's content and swap it in place, through the [Navigation API](https://developer.mozilla.org/en-US/docs/Web/API/Navigation_API) (`src/docs/router.svelte.ts`); browsers without it load each page in full. Pages with three or more second- and third-level headings get a table of contents on wide screens.

`/docs/writing` ([source](src/docs/content/writing.md)) shows every element with its Markdown. It isn't linked from the sidebar. Besides Markdown, pages can use:

| Element                                                           | Purpose                                                        |
| ----------------------------------------------------------------- | -------------------------------------------------------------- |
| `<preview example="button/slots" code />`                         | Live example, with its source                                  |
| `<preview component="button" state="hover">`                      | Live component in a chosen state                               |
| `<pin part="icon" side="bottom">`                                 | Label attached to a part, inside a preview                     |
| `<states component="button" show="rest hover disabled">`          | One component in several states                                |
| `<token name="color-text-info" />`                                | Token pill with a swatch                                       |
| `<tokens match="color-text-*" />`                                 | Token table, read from the theme's `tokens.css`                |
| `<palette name="info" />`                                         | Color ramp with copyable HEX, RGB, HSL and OKLCH values        |
| `<contrast text="…" surface="…" />`                               | Contrast ratio of two color tokens                             |
| `<compare>`, `<do>`, `<dont>`                                     | Guidance side by side                                          |
| `<columns>`, `<column>`, `<steps>`, `<cards>`, `<card>`           | Page structure                                                 |
| `<files>`, `<badge type="new" />`                                 | File tree and status label                                     |
| `<tabs>`                                                          | React (`tsx`, `jsx`) and Svelte (`svelte`) code fences in tabs |
| `<reference component="button" page="props" />`                   | A page of `packages/llm/docs/` in both frameworks              |
| `> [!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, `[!WARNING]`, `[!CAUTION]` | Callout, with an optional title on the same line               |

Put block tags on their own line, with blank lines around them. The elements are Svelte components in `src/docs/elements/`, registered in its `index.ts`. When a page needs a state that takes markup, add an example to `src/docs/examples/<component>/`. Run `node --test src/docs/lib/lib.test.ts` after changing the parsers in `src/docs/lib/`.

## Registry installation

Start `pnpm dev`, then run this from a consumer project already initialized with shadcn (Tailwind CSS is optional):

```sh
pnpm dlx shadcn@latest add http://localhost:5173/r/button.json
```

Button uses the same framework layout as the other components: `button/index.tsx` for React or `button/index.ts` for Svelte, plus its framework implementation, shared variants, and stylesheet. The registry also includes `_spark/utils/spark-utils.ts`, installs `clsx`, and resolves the shared `spark-styles` dependency. Imports are rewritten to relative paths; consumers need no Spark aliases. The existing `button.json` URL remains a React alias for `button-react.json`. ListItem (`list-item-react`, `list-item-svelte`, with the `list-item.json` React alias) is a native item of the same layout; it is a display-only row, and no other component imports it. The registry build adds a package to an item's `registryDependencies` whenever that item imports another package's native item. Components load their functional CSS automatically. Install `spark-theme-retro` or `spark-theme-modern` separately and import the chosen stylesheet globally. See [styling and customization](packages/styles/README.md) for theme installation, customization, and optional Tailwind integration.

To publish, build with your public registry URL and host `dist/` as static files. It contains the landing page and, at `/r/`, the registry:

```sh
REGISTRY_BASE_URL=https://YOUR_HOST/r pnpm build
```

Consumers can then use the deployed item URL or configure their own namespace:

```json
{
  "registries": {
    "@spark-ui": "https://YOUR_HOST/r/{name}.json"
  }
}
```

```sh
pnpm dlx shadcn@latest add @spark-ui/button
```

`pnpm dev` always uses port 5173, because every `registryDependencies` URL in the generated items is absolute. The local registry uses `REGISTRY_BASE_URL` when set, then the forwarded address of a Coder workspace, then `homepage` in `registry.json` (`http://localhost:5173`). Keep `homepage` generic: the file is tracked, and no build writes your address into it.

## Adding a component

1. Create `packages/<name>/src` and a component-root `tsconfig.json` extending `../../tsconfig.json` with `include: ["src"]`. A component package manifest is unnecessary.
2. Add the public entry files and any colocated stories. Storybook automatically discovers all package stories and generates component documentation. Keep imports within a component relative, including explicit file extensions; use `@spark/<name>/…` for local cross-component imports.
3. Run `pnpm aliases:sync` to add the new source alias. Declare shared development and framework dependencies in the root `package.json`.
4. Add an item to `registry.json` listing every source file and external dependency required by the copied component. Exclude development configs, barrels used only for development, and stories. Use `registry:ui`, `registry:lib`, or `registry:hook` file types to choose consumer destinations.
5. For native items without framework metadata, keep distributed imports consumer-compatible: use `@/components/ui/<name>` for other components and `@/lib/...` for utilities, with matching TypeScript paths. Include dependent source files or declare `registryDependencies` using a full item URL or a configured namespace. Bare dependency names resolve to the official shadcn registry.
6. Run the checks below and install the generated item into a separate shadcn project to verify aliases and dependencies.

Native framework items declare `meta.framework` (`react` or `svelte`) in `registry.json` and list their complete source files and npm dependencies. The framework registry builder resolves their `@spark/` imports to portable relative paths, just as it does for vendored Ark/Zag sources. Native entries without framework metadata must use consumer-compatible imports.

## Commands

| Command                  | Purpose                                                            |
| ------------------------ | ------------------------------------------------------------------ |
| `pnpm dev`               | Build registry JSON and start the landing page with the registry   |
| `pnpm display`           | Start the internal display bench                                   |
| `pnpm storybook`         | Start Storybook with all component stories and guides              |
| `pnpm build`             | Build and check the public site; needs `REGISTRY_BASE_URL`         |
| `pnpm preview`           | Serve `dist/` on port 4173                                         |
| `pnpm storybook:build`   | Build and check the publishable Storybook in `storybook-static/`   |
| `pnpm storybook:preview` | Serve `storybook-static/` on port 6006                             |
| `pnpm registry:build`    | Rebuild the local registry in `public/r/` after source changes     |
| `pnpm typecheck`         | Check landing page, bench, config, stories, and workspace packages |
| `pnpm check`             | Check alias drift, TypeScript, and formatting                      |
| `pnpm aliases:sync`      | Regenerate `@spark` mappings from component source roots           |
| `pnpm aliases:check`     | Verify `@spark` mappings without changing configuration            |
| `pnpm format`            | Format repository source and configuration                         |

`pnpm dev` generates the registry JSON once, before the server starts. Re-run `pnpm registry:build` after editing source to refresh the copy served at `/r/`; component previews update through Vite HMR. Each changed build adds a release directory to `public/r/`. Run `make registry-prune` to keep only the current one. `pnpm build` never reads `public/r/`: it builds the public registry separately, so local releases and URLs stay out of `dist/`.

Storybook loads every theme in `packages/themes/src/<name>/index.css`. Use the **Theme** toolbar to switch between the compact `retro` theme and the rounded `modern` theme. Storybook keeps the choice in the URL (`&globals=theme:modern`). A new theme directory appears there without configuration. To choose themes when starting or building Storybook:

```sh
STORYBOOK_THEME=<name> pnpm storybook             # start on <name>, keep the dropdown
STORYBOOK_THEMES=<name> pnpm storybook:build      # ship <name> only, no dropdown
STORYBOOK_THEMES=retro,<name> pnpm storybook      # limit the dropdown
```

Unknown names in these variables stop Storybook at startup. A theme in a URL that Storybook no longer offers falls back to the initial theme. The display bench takes its theme from the import in `src-display/sample-styles.css`.

## Publishing Storybook

Host the output of `pnpm storybook:build` as static files. Never expose `pnpm storybook` or `pnpm storybook:preview` to the internet. After the build, `scripts/storybook-release.ts`:

- adds a Content Security Policy to both HTML pages. Its script hashes change with the build, so never copy them by hand;
- writes `_headers` with the full set of response headers. Netlify and Cloudflare Pages read this file; on any other host, configure the same headers. `frame-ancestors`, which stops other sites from embedding Storybook, works only as a response header;
- collects third-party licenses in `licenses/`;
- fails if the output contains PP Mori, internal hostnames, local paths, credentials, source maps or `project.json`.

Serve it from its own origin, with no login or cookies shared with other sites: a built Storybook accepts control messages from any page that opens it. Builds leave out the landing page story (`packages/styles/mesh.stories.tsx`) because it bundles PP Mori.

## Editable Ark/Zag imports

Ark and Zag are read-only upstream sources in sibling `../ark` and `../zag` checkouts. The importer reads **committed Git objects**, pins both commits in `vendor.lock.json`, and never changes those repositories. Set `ARK_SOURCE` / `ZAG_SOURCE` to override their locations. The current imports include Checkbox, Field, Dialog, Popover, Locale, and Environment for React and Svelte; Button stays native.

```sh
make import checkbox DRY_RUN=1  # dependency/file/change report, no writes
make import checkbox            # equivalent: make import COMPONENT=checkbox
make import dialog popover      # import a batch; duplicate names are ignored
make import COMPONENTS="dialog popover"
pnpm vendor:import dialog popover
make verify-imports
pnpm registry:build
```

Node 22.18+ with built-in TypeScript stripping is required for importer commands (the development environment uses Node 26). `package.json` pins pnpm. The private `vendor-tools` workspace supplies TypeScript 6 for Svelte's language tools; the app remains on TypeScript 7.

Each component has editable `react.tsx`, `svelte.ts`, and `styles.css` entry files under `packages/<name>/src`. Visual entries export assembled components and their props under their actual names (for example, `DatePicker` and `DatePickerProps`), with nested `parts` props for customization. Subcomponents remain available on the same export, such as `DatePicker.Root` and `DatePicker.Input`; the native Button primitive is `Button.Root`. React compositions are editable in `react.tsx`; Svelte compositions are attached in `svelte.ts`, with editable markup in `svelte/<component>-composition.svelte`. Functional styles load automatically. Select a theme from your project's global stylesheet. Ark implementation lives in the framework folders; Zag machines live in `common/zag`. Framework adapters, providers, and shared utilities live in `packages/shared/src`. Provider entrypoints reference those same shared context modules. Internal cross-component sources, such as Presence, are included automatically without forcing a public styled component installation.

Public entry files and CSS are seeded once. Add wrappers and exports there, or edit implementation files directly. The importer rejects direct regeneration over locally modified/deleted implementation files; use the merge workflow below. Keep registered source paths stable. The registry verifier rejects unregistered file imports: register additional source files in the import tooling before publishing new local modules. Installed consumer copies are entirely owned by the consumer and have no such generation constraint.

Batch imports validate every requested component before writing sources. If any component has no upstream implementation, the entire batch fails. Missing React or Svelte implementations produce warnings when the other framework is available. Imports also create missing package `tsconfig.json` files for public components, internal dependencies, and shared sources, preserving existing configs. Do not combine positional names with `COMPONENT` or `COMPONENTS`.

Applying imports creates a local, Git-ignored `.import.lock.json` ledger. It retains requested/resulting components, upstream revisions, generation reports, branch names and commits, operation phases, command output, warnings, errors, and merge/cleanup results across runs. `vendor.lock.json` remains the committed source manifest. Dry runs change neither ledger nor sources. Keep the local ledger until you finish merging and cleaning up its recorded operations.

### Registry installation

The registry works only with the `shadcn` CLI, for React and Svelte projects alike. Every item name ends in its framework: `<component>-react` or `<component>-svelte`. Configure the registry in the consumer's `components.json` (keep `"tsx": true`; Svelte projects use the same file):

```json
{
  "registries": {
    "@spark": "https://YOUR_HOST/r/{name}.json"
  }
}
```

```sh
pnpm dlx shadcn@latest add @spark/dialog-svelte @spark/tabs-svelte
pnpm dlx shadcn@latest add @spark/dialog-react
pnpm dlx shadcn@latest add https://YOUR_HOST/r/tabs-svelte.json
```

Use `shadcn` 4.7.0 or later: earlier versions write `@ui/…` targets as literal `@ui/` folders. Pin it in the consumer when it runs a local `shadcn` binary.

`shadcn add` always fetches a base color, `colors/<baseColor>.json`, from `ui.shadcn.com`. Where that host is unreachable, set `REGISTRY_URL` to Spark's registry; the build serves an empty base color for every `shadcn` base color name (Spark items carry no color variables), and nothing else is requested from `REGISTRY_URL`:

```sh
REGISTRY_URL=https://YOUR_HOST/r pnpm dlx shadcn@latest add @spark/toast-svelte
```

The dev and preview servers answer missing `/r/…` paths with a JSON 404, never the app's HTML.

Public React and Svelte items, `spark-styles`, and the themes are listed in the root `registry.json`. Its generated items leave out their dependency URLs; the served `r/registry.json` has them. `registry.react.json` and `registry.svelte.json` are generated catalogs.

The installed layout is `<ui alias>/<component>/index.tsx` (React) or `index.ts` (Svelte), `styles.css`, `react/` or `svelte/`, and `common/`. Every item, including the internal `source-*` dependencies, is `registry:lib`, and every file is a `registry:file` with an alias-prefixed target such as `@ui/select/index.tsx`; the registry build fails otherwise. The `shadcn` CLI resolves `@ui/` and `@components/` against the consumer's aliases and writes `registry:file` content unchanged, so `.svelte` files install as published. Shared files, including `spark-utils.ts`, install under `<ui alias>/_spark/`. Themes install under `<components alias>/css/<theme>/` (`@components/css/…` targets). Workspace `@spark/` imports are rewritten to normal relative imports during registry generation; consumers need no Spark aliases, Ark packages, or Zag packages. Each source module has one canonical target and one internal registry item; a public item explicitly lists its complete dependency closure, avoiding registry cycles. Installing another component reuses the same context/store/layer-stack files.

Third-party packages such as Floating UI, Internationalized Date, and framework runtimes remain npm dependencies. Node ambient types are declared because upstream sources reference `process` and `Error.captureStackTrace`. Preserve the included Ark/Zag license notices when redistributing.

For production, set the public registry URL:

```sh
REGISTRY_BASE_URL=https://YOUR_HOST/r pnpm build
```

The build stops if the URL is missing, does not use HTTPS, or points to a private host. Afterwards it fails if `dist/` contains internal hostnames, local paths, credentials, or source maps (`scripts/release-scan.ts`, shared with the Storybook build). `pnpm test:registry` builds its registry against a temporary `127.0.0.1` server into `.vendor-tests/registry/`, never into the served `public/r`.

Publish the entire `dist/r` directory. It holds only the current release, so keep the `/r/<hash>/` directories already on the host: public aliases point to immutable, content-addressed release dependencies, and cached items can still request older ones. Release identity includes the locked graph, source contents, and registry base URL. Do not mix shared sources from different releases in one consumer project; upgrade interacting components together. Registry CLI overwrite is not a three-way merge for consumer customizations.

### Upstream update branches

Bootstrap **once**, after committing the initial import and before customizing upstream implementation files:

```sh
make bootstrap-upstream
```

This creates `vendor/upstream` from the clean committed baseline. It intentionally refuses a dirty checkout or implementation files that no longer match their generated hashes.

```sh
make update
```

By default, this uses the committed `HEAD` of the sibling `../ark` and `../zag` folders. Check out the desired compatible branches in those repositories first; tracked changes must be committed or stashed. The updater never switches or modifies their branches. Set `ARK_SOURCE` / `ZAG_SOURCE` to override the folders.

To select specific commits instead, pass either or both refs (an omitted ref still defaults to its local `HEAD`):

```sh
make update ARK_REF=<ark-commit> ZAG_REF=<zag-commit>
```

`make update-upstream` remains an alias with the same options. The command regenerates all previously imported components on a `vendor/candidate-*` branch, advances `vendor/upstream`, then merges it into a new `update/upstream-*` branch based on your current branch. Both temporary branch names include the requested component name or deduplicated batch count, followed by a timestamp/hash (for example, `update/upstream-date-picker-<suffix>` or `update/upstream-2-components-<suffix>`). Updates without explicit names label the set of existing components. Once bootstrapped, `make import <new-component...>` uses this same workflow at the revisions pinned in `vendor.lock.json`. Compatible Ark/Zag versions are required; the importer checks Ark's declared Zag requirements against the selected source versions.

Generated commits use your Git identity when configured, otherwise the explicit automation identity `Spark UI Importer <spark-ui-importer@localhost>` without changing Git configuration. No automatic conflict resolution favors upstream. Resolve source conflicts and commit, then run `pnpm registry:build`, commit the regenerated `registry.json`, and validate before merging the update branch. `git merge --abort` aborts a conflicted integration. A generation failure leaves the candidate branch available for inspection and preserves your original branch. Do not merge candidate branches directly or delete the permanent baseline branch. This v1 workflow updates Spark; it does not update customized copies in consuming projects.

After reviewing and validating the import, switch to the branch that should receive it:

```sh
git switch main                 # or your current development/release branch
pnpm vendor:merge                # selects the sole pending review branch
pnpm vendor:merge update/upstream-date-picker-<suffix>
make merge-import BRANCH=update/upstream-date-picker-<suffix>
```

The merge command uses the ledger and merges into the branch checked out at invocation. If several operations are pending, specify the review branch explicitly. It requires a clean checkout and a normal target branch. A successful merge deletes that operation's candidate and review branches after confirming their commits are included in the target; it preserves `vendor/upstream` and unrelated branches. Branches changed since recording or checked out in another worktree are retained with a reason in the ledger. No remote branches are changed.

If the target merge conflicts, resolve and commit on the target, then rerun the same merge command to finish cleanup. You can also abort with `git merge --abort` and retry later. Interrupted cleanup can be retried without repeating the merge. If a branch was retained, inspect and preserve any extra work before restoring its recorded tip or deleting it manually, then retry. Missing or malformed ledger data blocks automated merging and cleanup; restore the local ledger before continuing. Direct imports before bootstrap are logged but do not create review branches.

### Importer validation

```sh
pnpm test:importer       # parsing, dependency closure, version constraints, Git merge conflicts
pnpm verify-imports
pnpm check              # alias drift, app, imported React/Svelte types, authored formatting
REGISTRY_BASE_URL=https://ui.example.com/r pnpm build
pnpm storybook:build
pnpm test:registry       # real CLIs, isolated installs, reversed installation order, type checks
pnpm exec playwright install chromium
pnpm test:browser        # run after test:registry; uses its installed consumer fixtures
```

Consumer fixtures live under ignored `.vendor-tests/`. Browser checks render on the server and hydrate in Chromium, then exercise Field/Checkbox context, RTL provider propagation, nested Dialog/Popover dismissal, focus restoration, and scroll restoration in both frameworks. `PLAYWRIGHT_CHROMIUM_EXECUTABLE` can select an existing Chromium binary. Automated merge fixtures cover independent edits, overlapping changes, additions, upstream deletion, and deletion of locally modified files.
