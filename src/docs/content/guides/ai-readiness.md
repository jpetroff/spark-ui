# AI readiness

A coding agent works best when it can read the answer instead of guessing. Spark UI puts the source, the reference and the rules inside your project.

## Why it works

- **Source is local.** An agent reads the component you actually have, including your edits.
- **Choices are named.** Keywords and tokens such as `outer column` or `--color-text-danger` say what they mean, so there are fewer arbitrary values to invent.
- **Structure repeats.** Rows, fields and overlays are built the same way, so one example carries over to the next component.
- **The reference is offline.** It’s versioned with your app and matches one framework.

## Install the reference

<steps>

1. **Add the package**

   ```bash
   pnpm add -D @spark-ui/llm
   ```

2. **Set it up for your framework**

   Use `--framework svelte` for Svelte. `--agents` adds instructions and skills for Claude Code and Codex. Leave it out to set those up yourself.

   ```bash
   pnpm exec spark-llm setup --framework react --agents
   ```

3. **Commit `.spark-ui/`** so that everyone, and every agent, reads the same version.

</steps>

## Look up only what’s needed

Agents start with a short page and go deeper only when the task calls for it. This keeps their context small. The same commands work for people.

| Question                     | Command                                       |
| ---------------------------- | --------------------------------------------- |
| Which component fits?        | `node .spark-ui/cli.mjs search "date range"`  |
| How do I use it?             | `node .spark-ui/cli.mjs component dialog`     |
| Which props does it take?    | `node .spark-ui/cli.mjs props dialog`         |
| How do I change its markup?  | `node .spark-ui/cli.mjs parts dialog`         |
| When is it the right choice? | `node .spark-ui/cli.mjs guide pattern-dialog` |

## Teach it your project

Everything in `.spark-ui/` is Markdown you can edit.

- `project.md` holds your product’s rules: vocabulary, preferred patterns, things to avoid.
- `components/<name>/` documents your own components.
- `guides/pattern-<name>.md` records a solution, so it’s reused instead of reinvented.

Write rules an agent can check. “One default button per view” works. “Keep it clean” doesn’t.

## Keep it current

- After upgrading the package, run `pnpm exec spark-llm update`. It keeps your edits and sets conflicts aside for review.
- After changing a component, update its page in the same commit.
- `node .spark-ui/cli.mjs doctor` finds missing files, version mismatches and open conflicts.

## Review what agents write

- Does it use tokens and layout keywords, or made-up values?
- Does it reuse an installed component, or rebuild one?
- Do icon-only buttons have names, and do fields have labels?
- Does it handle empty, loading and error states?
