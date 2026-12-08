import { ariaAttr } from "@spark/shared/common/zag/dom-query/shared.ts";
import { dataAttr } from "@spark/shared/common/zag/dom-query/shared.ts";
import { getNativeEvent } from "@spark/shared/common/zag/dom-query/index.ts";
import { isLeftClick } from "@spark/shared/common/zag/dom-query/index.ts";
import { isVirtualClick } from "@spark/shared/common/zag/dom-query/index.ts";
import type { NormalizeProps } from "@spark/shared/common/zag/types/index.ts";
import type { PropTypes } from "@spark/shared/common/zag/types/index.ts";
import type { Required } from "@spark/shared/common/zag/types/index.ts";
import { mergeWithDefault } from "@spark/shared/common/zag/utils/index.ts";
import { parts } from "./password-input.anatomy.ts";
import * as dom from "./password-input.dom.ts"
import type { IntlTranslations } from "./password-input.types.ts";
import type { PasswordInputApi } from "./password-input.types.ts";
import type { PasswordInputService } from "./password-input.types.ts";

const defaultTranslations: Required<IntlTranslations> = {
  visibilityTrigger: (visible) => (visible ? "Hide password" : "Show password"),
}

export function connect<T extends PropTypes>(
  service: PasswordInputService,
  normalize: NormalizeProps<T>,
): PasswordInputApi<T> {
  const { scope, prop, context } = service

  const visible = context.get("visible")
  const disabled = !!prop("disabled")
  const invalid = !!prop("invalid")
  const readOnly = !!prop("readOnly")
  const required = !!prop("required")
  const interactive = !(readOnly || disabled)
  const translations = mergeWithDefault(defaultTranslations, prop("translations"))

  return {
    visible,
    disabled,
    invalid,
    focus() {
      dom.getInputEl(scope)?.focus()
    },
    setVisible(value) {
      service.send({ type: "VISIBILITY.SET", value })
    },
    toggleVisible() {
      service.send({ type: "VISIBILITY.SET", value: !visible })
    },

    getRootProps() {
      return normalize.element({
        ...parts.root.attrs,
        dir: prop("dir"),
        "data-disabled": dataAttr(disabled),
        "data-invalid": dataAttr(invalid),
        "data-readonly": dataAttr(readOnly),
      })
    },

    getLabelProps() {
      return normalize.label({
        ...parts.label.attrs,
        htmlFor: dom.getInputId(scope),
        "data-disabled": dataAttr(disabled),
        "data-invalid": dataAttr(invalid),
        "data-readonly": dataAttr(readOnly),
        "data-required": dataAttr(required),
      })
    },

    getInputProps() {
      return normalize.input({
        ...parts.input.attrs,
        id: dom.getInputId(scope),
        autoCapitalize: "off",
        name: prop("name"),
        required: prop("required"),
        autoComplete: prop("autoComplete"),
        spellCheck: false,
        readOnly,
        disabled,
        type: visible ? "text" : "password",
        "data-state": visible ? "visible" : "hidden",
        "aria-invalid": ariaAttr(invalid),
        "data-disabled": dataAttr(disabled),
        "data-invalid": dataAttr(invalid),
        "data-readonly": dataAttr(readOnly),
        ...(prop("ignorePasswordManagers") ? passwordManagerProps : {}),
      })
    },

    getVisibilityTriggerProps() {
      return normalize.button({
        ...parts.visibilityTrigger.attrs,
        type: "button",
        "aria-controls": dom.getInputId(scope),
        "data-readonly": dataAttr(readOnly),
        disabled,
        "data-disabled": dataAttr(disabled),
        "data-state": visible ? "visible" : "hidden",
        "aria-label": translations?.visibilityTrigger?.(visible),
        onPointerDown(event) {
          if (!isLeftClick(event)) return
          if (!interactive) return
          event.preventDefault()
          service.send({ type: "TRIGGER.CLICK", src: "pointer" })
        },
        onClick(event) {
          // pointer clicks are handled on pointerdown
          if (!isVirtualClick(getNativeEvent(event))) return
          if (!interactive) return
          service.send({ type: "TRIGGER.CLICK", src: "keyboard" })
        },
      })
    },

    getIndicatorProps() {
      return normalize.element({
        ...parts.indicator.attrs,
        "aria-hidden": true,
        "data-state": visible ? "visible" : "hidden",
        "data-disabled": dataAttr(disabled),
        "data-invalid": dataAttr(invalid),
        "data-readonly": dataAttr(readOnly),
      })
    },

    getControlProps() {
      return normalize.element({
        ...parts.control.attrs,
        "data-disabled": dataAttr(disabled),
        "data-invalid": dataAttr(invalid),
        "data-readonly": dataAttr(readOnly),
      })
    },
  }
}

const passwordManagerProps = {
  // 1Password
  "data-1p-ignore": "",
  // LastPass
  "data-lpignore": "true",
  // Bitwarden
  "data-bwignore": "true",
  // Dashlane
  "data-form-type": "other",
  // Proton Pass
  "data-protonpass-ignore": "true",
}
