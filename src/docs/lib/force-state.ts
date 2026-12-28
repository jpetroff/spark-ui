export const forcedStates = ['hover', 'active', 'focus', 'focus-visible']

const pseudoClass = /:(hover|active|focus-visible|focus)(?![\w-])/g

/** `:hover` becomes `:is(:hover, [data-force~='hover'])`, which has the same specificity. */
export function rewriteSelector(selector: string) {
  if (selector.includes('data-force')) return selector
  return selector.replace(pseudoClass, (match, name) => `:is(${match}, [data-force~='${name}'])`)
}

function rewriteRules(rules: CSSRuleList) {
  for (const rule of rules) {
    if (rule instanceof CSSStyleRule) {
      const selector = rewriteSelector(rule.selectorText)
      if (selector !== rule.selectorText) rule.selectorText = selector
    }
    if (rule instanceof CSSImportRule && rule.styleSheet) rewriteRules(rule.styleSheet.cssRules)
    if ('cssRules' in rule) rewriteRules(rule.cssRules as CSSRuleList)
  }
}

const rewritten = new WeakSet<CSSStyleSheet>()

/** Lets data-force stand in for pointer and focus states in every stylesheet loaded so far. */
function rewriteStyleSheets() {
  for (const sheet of document.styleSheets) {
    if (rewritten.has(sheet)) continue
    rewritten.add(sheet)
    try {
      rewriteRules(sheet.cssRules)
    } catch {
      // Browser extensions add cross-origin sheets that can't be read.
    }
  }
}

const interactive = 'button, a[href], input, select, textarea, [tabindex], [role]'

/** Attributes that Ark writes, so that it can also remove them while a state is held. */
export const mirrored = ['data-hover', 'data-active', 'data-focus', 'data-focus-visible']

/** Shows `state` on the element matching `target`, or on the first interactive element. */
export function forceState(root: HTMLElement, state: string, target?: string) {
  const first = root.querySelector<HTMLElement>('label[data-scope], ' + interactive)
  const element = target ? root.querySelector<HTMLElement>(target) : first
  if (!element) return false
  rewriteStyleSheets()
  const forced = state === 'focus-visible' ? 'focus focus-visible' : state
  if (!element.matches('label') || state === 'hover') element.dataset.force = forced
  else {
    // Checkbox, Switch and similar focus the input in their label, never the label itself.
    element.querySelector('input')?.setAttribute('data-force', forced)
  }
  if (element.matches('label')) {
    // Ark repeats the state of that input on every part, and the theme reads it there.
    const attributes =
      state === 'focus-visible' ? ['data-focus', 'data-focus-visible'] : [`data-${state}`]
    for (const part of [element, ...element.querySelectorAll('[data-part]')]) {
      for (const attribute of attributes) {
        if (!part.hasAttribute(attribute)) part.setAttribute(attribute, '')
      }
    }
  }
  return true
}
