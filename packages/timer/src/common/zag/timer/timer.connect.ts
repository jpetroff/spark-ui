import type { Service } from "@spark/shared/common/zag/core/index.ts";
import type { NormalizeProps } from "@spark/shared/common/zag/types/index.ts";
import type { PropTypes } from "@spark/shared/common/zag/types/index.ts";
import type { Required } from "@spark/shared/common/zag/types/index.ts";
import { match } from "@spark/shared/common/zag/utils/index.ts";
import { mergeWithDefault } from "@spark/shared/common/zag/utils/index.ts";
import { parts } from "./timer.anatomy.ts";
import * as dom from "./timer.dom.ts"
import type { IntlTranslations } from "./timer.types.ts";
import type { TimerApi } from "./timer.types.ts";
import type { TimerSchema } from "./timer.types.ts";

const defaultTranslations: Required<IntlTranslations> = {
  areaLabel: (time, formattedTime) =>
    `${time.days} days ${formattedTime.hours}:${formattedTime.minutes}:${formattedTime.seconds}`,
}

const validActions = new Set(["start", "pause", "resume", "reset", "restart"])

export function connect<T extends PropTypes>(service: Service<TimerSchema>, normalize: NormalizeProps<T>): TimerApi<T> {
  const { state, send, computed, scope, prop } = service
  const translations = mergeWithDefault(defaultTranslations, prop("translations"))

  const running = state.matches("running")
  const paused = state.matches("paused")

  const time = computed("time")
  const formattedTime = computed("formattedTime")
  const progressPercent = computed("progressPercent")

  return {
    running,
    paused,
    time,
    formattedTime,
    progressPercent,
    start() {
      send({ type: "START" })
    },
    pause() {
      send({ type: "PAUSE" })
    },
    resume() {
      send({ type: "RESUME" })
    },
    reset() {
      send({ type: "RESET" })
    },
    restart() {
      send({ type: "RESTART" })
    },

    getRootProps() {
      return normalize.element({
        id: dom.getRootId(scope),
        ...parts.root.attrs,
      })
    },

    getAreaProps() {
      return normalize.element({
        role: "timer",
        id: dom.getAreaId(scope),
        "aria-label": translations.areaLabel?.(time, formattedTime),
        "aria-atomic": true,
        ...parts.area.attrs,
      })
    },

    getControlProps() {
      return normalize.element({
        ...parts.control.attrs,
      })
    },

    getItemProps(props) {
      const value = time[props.type]
      return normalize.element({
        ...parts.item.attrs,
        "data-type": props.type,
        style: {
          "--value": value,
        },
      })
    },

    getItemLabelProps(props) {
      return normalize.element({
        ...parts.itemLabel.attrs,
        "data-type": props.type,
      })
    },

    getItemValueProps(props) {
      return normalize.element({
        ...parts.itemValue.attrs,
        "data-type": props.type,
      })
    },

    getSeparatorProps() {
      return normalize.element({
        "aria-hidden": true,
        ...parts.separator.attrs,
      })
    },

    getActionTriggerProps(props) {
      if (!validActions.has(props.action)) {
        throw new Error(
          `[zag-js] Invalid action: ${props.action}. Must be one of: ${Array.from(validActions).join(", ")}`,
        )
      }

      return normalize.button({
        ...parts.actionTrigger.attrs,
        hidden: match(props.action, {
          start: () => running || paused,
          pause: () => !running,
          reset: () => !running && !paused,
          resume: () => !paused,
          restart: () => false,
        }),
        type: "button",
        onClick(event) {
          if (event.defaultPrevented) return
          send({ type: props.action.toUpperCase() })
        },
      })
    },
  }
}
