import { dataAttr } from "@spark/shared/common/zag/dom-query/shared.ts";
import type { NormalizeProps } from "@spark/shared/common/zag/types/index.ts";
import type { PropTypes } from "@spark/shared/common/zag/types/index.ts";
import type { Required } from "@spark/shared/common/zag/types/index.ts";
import { mergeWithDefault } from "@spark/shared/common/zag/utils/index.ts";
import { parts } from "./clipboard.anatomy.ts";
import type { ClipboardService } from "./clipboard.types.ts";
import type { ClipboardApi } from "./clipboard.types.ts";
import type { IntlTranslations } from "./clipboard.types.ts";
import * as dom from "./clipboard.dom.ts"

const defaultTranslations: Required<IntlTranslations> = {
  triggerLabel: (copied) => (copied ? "Copied to clipboard" : "Copy to clipboard"),
}

export function connect<T extends PropTypes>(service: ClipboardService, normalize: NormalizeProps<T>): ClipboardApi<T> {
  const { state, send, context, scope, prop } = service
  const copied = state.matches("copied")
  const translations = mergeWithDefault(defaultTranslations, prop("translations"))

  return {
    copied,
    value: context.get("value"),
    setValue(value) {
      send({ type: "VALUE.SET", value })
    },
    copy() {
      send({ type: "COPY" })
    },

    getRootProps() {
      return normalize.element({
        ...parts.root.attrs,
        "data-copied": dataAttr(copied),
        id: dom.getRootId(scope),
      })
    },

    getLabelProps() {
      return normalize.label({
        ...parts.label.attrs,
        htmlFor: dom.getInputId(scope),
        "data-copied": dataAttr(copied),
        id: dom.getLabelId(scope),
      })
    },

    getControlProps() {
      return normalize.element({
        ...parts.control.attrs,
        "data-copied": dataAttr(copied),
      })
    },

    getInputProps() {
      return normalize.input({
        ...parts.input.attrs,
        defaultValue: context.get("value"),
        "data-copied": dataAttr(copied),
        readOnly: true,
        "data-readonly": "true",
        id: dom.getInputId(scope),
        onFocus(event) {
          event.currentTarget.select()
        },
        onCopy() {
          send({ type: "INPUT.COPY" })
        },
      })
    },

    getTriggerProps() {
      return normalize.button({
        ...parts.trigger.attrs,
        type: "button",
        "aria-label": translations.triggerLabel?.(copied),
        "data-copied": dataAttr(copied),
        onClick() {
          send({ type: "COPY" })
        },
      })
    },

    getIndicatorProps(props) {
      return normalize.element({
        ...parts.indicator.attrs,
        hidden: props.copied !== copied,
      })
    },
  }
}
