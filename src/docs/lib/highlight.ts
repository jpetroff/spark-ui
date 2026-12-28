import type { HighlighterCore, LanguageInput, ThemedToken } from 'shiki/core'

const languages: Record<string, () => Promise<{ default: LanguageInput }>> = {
  tsx: () => import('shiki/langs/tsx.mjs'),
  ts: () => import('shiki/langs/typescript.mjs'),
  svelte: () => import('shiki/langs/svelte.mjs'),
  css: () => import('shiki/langs/css.mjs'),
  html: () => import('shiki/langs/html.mjs'),
  json: () => import('shiki/langs/json.mjs'),
  bash: () => import('shiki/langs/bash.mjs'),
  md: () => import('shiki/langs/markdown.mjs'),
  diff: () => import('shiki/langs/diff.mjs'),
}
const aliases: Record<string, string> = {
  js: 'tsx',
  jsx: 'tsx',
  typescript: 'ts',
  sh: 'bash',
  shell: 'bash',
  markdown: 'md',
}

let highlighter: Promise<HighlighterCore> | undefined

/** Shiki and its grammars load with the first code block. Colors are the --code-* variables. */
async function createHighlighter() {
  const [{ createHighlighterCore, createCssVariablesTheme }, { createJavaScriptRegexEngine }] =
    await Promise.all([import('shiki/core'), import('shiki/engine/javascript')])
  return createHighlighterCore({
    themes: [createCssVariablesTheme({ name: 'spark', variablePrefix: '--code-' })],
    langs: [],
    engine: createJavaScriptRegexEngine({ forgiving: true }),
  })
}

/** Colored tokens for each line, or undefined for a language without a grammar here. */
export async function highlight(code: string, name: string): Promise<ThemedToken[][] | undefined> {
  const lang = aliases[name] ?? name
  const load = languages[lang]
  if (!load) return
  const shiki = await (highlighter ??= createHighlighter())
  await shiki.loadLanguage((await load()).default)
  if (lang === 'md') await shiki.loadLanguage(import('shiki/langs/html-derivative.mjs'))
  return shiki.codeToTokensBase(code, { lang, theme: 'spark' })
}
