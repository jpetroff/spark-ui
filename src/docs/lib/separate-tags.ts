const containers = 'div|compare|do|dont|columns|column|steps|files|tabs|cards|details'
const containerTag = new RegExp(`^ {0,3}</?(${containers})(\\s[^>]*)?>\\s*$`)
const summary = /^ {0,3}<summary>.*<\/summary>\s*$/

/**
 * Puts blank lines around container tags outside code fences. Markdown inside a tag is only read
 * after a blank line, and tags on consecutive lines would otherwise print as text.
 */
export function separateTags(source: string) {
  let fence = ''
  return source
    .split('\n')
    .map((line) => {
      const marker = line.match(/^\s*(`{3,}|~{3,})/)?.[1]
      if (fence) {
        // A fence closes with at least as many of the same characters, and nothing after them.
        if (marker?.startsWith(fence) && line.trim() === marker) fence = ''
        return line
      }
      if (marker) fence = marker
      return containerTag.test(line) || summary.test(line) ? `\n${line}\n` : line
    })
    .join('\n')
}
