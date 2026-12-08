import { getWindow } from "@spark/shared/common/zag/dom-query/index.ts";
import { waitForPromise } from "@spark/shared/common/zag/dom-query/index.ts";
import { type WaitForOptions } from "@spark/shared/common/zag/dom-query/index.ts";
import { type WaitForPromiseReturn } from "@spark/shared/common/zag/dom-query/index.ts";

type EditableElement = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement

export function waitForElementValue(
  target: () => EditableElement | null,
  value: string,
  options: WaitForOptions,
): WaitForPromiseReturn<void> {
  const { timeout, rootNode } = options

  const win = getWindow(rootNode)
  const controller = new win.AbortController()

  return waitForPromise(
    new Promise<void>((resolve) => {
      const el = target()
      if (!el) return

      const checkValue = () => {
        if (el.value === value) {
          resolve()
          el.removeEventListener("input", checkValue)
        }
      }

      checkValue()

      el.addEventListener("input", checkValue, { signal: controller.signal })
    }),
    controller,
    timeout,
  )
}

export { waitForElement, waitForPromise } from "@spark/shared/common/zag/dom-query/index.ts"

export type { WaitForOptions as WaitOptions }
