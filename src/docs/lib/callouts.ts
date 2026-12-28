import type { MarkedExtension } from '@humanspeak/svelte-markdown'

export const calloutTitles = {
  note: 'Note',
  tip: 'Tip',
  important: 'Important',
  warning: 'Warning',
  caution: 'Caution',
}
export type CalloutKind = keyof typeof calloutTitles

const callout = /^ {0,3}> ?\[!(\w+)\][ \t]*([^\n]*)(?:\n|$)((?: {0,3}>[^\n]*(?:\n|$))*)/

/**
 * GitHub callouts with an optional title: > [!WARNING] Check focus order
 * The renderer's own alert extension prints the body as plain text, without links or tags.
 */
export const callouts: MarkedExtension = {
  extensions: [
    {
      name: 'callout',
      level: 'block',
      start: (source: string) => source.match(/^ {0,3}> ?\[!\w+\]/m)?.index,
      tokenizer(source) {
        const match = callout.exec(source)
        const kind = match?.[1]?.toLowerCase()
        if (!match || !kind || !(kind in calloutTitles)) return
        const body = match[3]!.replace(/^ {0,3}> ?/gm, '')
        return {
          type: 'callout',
          raw: match[0],
          kind,
          title: match[2]!.trim(),
          tokens: this.lexer.blockTokens(body, []),
        }
      },
    },
  ],
}
