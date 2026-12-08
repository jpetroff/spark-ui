import { mergeProps } from "@spark/shared/common/zag/core/index.ts";
import { dataAttr } from "@spark/shared/common/zag/dom-query/shared.ts";
import { getEventTarget } from "@spark/shared/common/zag/dom-query/index.ts";
import { isEditableElement } from "@spark/shared/common/zag/dom-query/index.ts";
import { getPlacementSide } from "@spark/shared/common/zag/popper/placement.ts";
import { getPlacementStyles } from "@spark/shared/common/zag/popper/get-styles.ts";
import type { NormalizeProps } from "@spark/shared/common/zag/types/index.ts";
import type { PropTypes } from "@spark/shared/common/zag/types/index.ts";
import type { Required } from "@spark/shared/common/zag/types/index.ts";
import { mergeWithDefault } from "@spark/shared/common/zag/utils/index.ts";
import { toPx } from "@spark/shared/common/zag/utils/index.ts";
import { parts } from "./tour.anatomy.ts";
import * as dom from "./tour.dom.ts"
import type { IntlTranslations } from "./tour.types.ts";
import type { StepActionMap } from "./tour.types.ts";
import type { TourApi } from "./tour.types.ts";
import type { TourService } from "./tour.types.ts";
import { getClipPath } from "./utils/clip-path.ts";
import { getEffectiveStepIndex } from "./utils/step.ts";
import { getEffectiveSteps } from "./utils/step.ts";
import { isDialogStep } from "./utils/step.ts";
import { isTooltipPlacement } from "./utils/step.ts";
import { isTooltipStep } from "./utils/step.ts";

const defaultTranslations: Required<IntlTranslations> = {
  nextStep: "next step",
  prevStep: "previous step",
  close: "close tour",
  progressText: ({ current, total }) => `${current + 1} of ${total}`,
  skip: "skip tour",
}

export function connect<T extends PropTypes>(service: TourService, normalize: NormalizeProps<T>): TourApi<T> {
  const { state, context, computed, send, prop, scope } = service
  const translations = mergeWithDefault(defaultTranslations, prop("translations"))
  const open = state.hasTag("open")

  const steps = Array.from(context.get("steps"))
  const stepIndex = computed("stepIndex")
  const step = computed("step")
  const hasTarget = typeof step?.target?.() !== "undefined"

  const hasNextStep = computed("hasNextStep")
  const hasPrevStep = computed("hasPrevStep")

  const firstStep = computed("isFirstStep")
  const lastStep = computed("isLastStep")

  const placement = context.get("currentPlacement")
  const placementSide = isTooltipPlacement(placement) ? getPlacementSide(placement) : undefined
  const targetRect = context.get("targetRect")
  // No visible previous step to move from (first open, reopen, same step), so parts should snap instead of animate
  const instant = context.get("suppressSpotlightTransition")
  const floatingOffset = context.get("floatingOffset")
  const tooltipPositioned = isTooltipStep(step) && floatingOffset != null

  const popperStyles = getPlacementStyles({
    strategy: "absolute",
    applyStyles: false,
    placement: tooltipPositioned && isTooltipPlacement(placement) ? placement : undefined,
  })

  const clipPath = getClipPath({
    enabled: isTooltipStep(step),
    rect: targetRect,
    rootSize: context.get("boundarySize"),
    radius: prop("spotlightRadius"),
  })

  const actionMap: StepActionMap = {
    next() {
      send({ type: "STEP.NEXT", src: "actionTrigger" })
    },
    prev() {
      send({ type: "STEP.PREV", src: "actionTrigger" })
    },
    dismiss() {
      send({ type: "DISMISS", src: "actionTrigger" })
    },
    skip() {
      send({ type: "SKIP", src: "actionTrigger" })
    },
    goto(id) {
      send({ type: "STEP.SET", value: id, src: "actionTrigger" })
    },
  }

  return {
    open: open,
    totalSteps: steps.length,
    stepIndex,
    step,
    hasNextStep,
    hasPrevStep,
    firstStep,
    lastStep,
    addStep(step) {
      const next = steps.concat(step)
      send({ type: "STEPS.SET", value: next, src: "addStep" })
    },
    removeStep(id) {
      const next = steps.filter((step) => step.id !== id)
      send({ type: "STEPS.SET", value: next, src: "removeStep" })
    },
    updateStep(id, stepOverrides) {
      const next = steps.map((step) => (step.id === id ? mergeProps(step, stepOverrides) : step))
      send({ type: "STEPS.SET", value: next, src: "updateStep" })
    },
    setSteps(steps) {
      send({ type: "STEPS.SET", value: steps, src: "setSteps" })
    },
    setStep(id) {
      send({ type: "STEP.SET", value: id })
    },
    start(id) {
      send({ type: "START", value: id })
    },
    isValidStep(id) {
      return steps.some((step) => step.id === id)
    },
    isCurrentStep(id) {
      return Boolean(step?.id === id)
    },
    next() {
      send({ type: "STEP.NEXT" })
    },
    prev() {
      send({ type: "STEP.PREV" })
    },
    getProgressPercent() {
      const index = getEffectiveStepIndex(steps, step?.id)
      const total = getEffectiveSteps(steps).length
      return ((index + 1) / total) * 100
    },
    getProgressText() {
      const index = getEffectiveStepIndex(steps, step?.id)
      const total = getEffectiveSteps(steps).length
      const details = { current: index, total }
      return translations.progressText(details)
    },

    getBackdropProps() {
      return normalize.element({
        ...parts.backdrop.attrs,
        id: dom.getBackdropId(scope),
        dir: prop("dir"),
        hidden: !open,
        "data-state": open ? "open" : "closed",
        "data-type": step?.type,
        "data-instant": dataAttr(instant),
        style: {
          "--tour-layer": 0,
          clipPath: isTooltipStep(step) ? `path("${clipPath}")` : undefined,
          position: isDialogStep(step) ? "fixed" : "absolute",
          inset: "0",
          willChange: isTooltipStep(step) ? "clip-path" : undefined,
        },
      })
    },

    getSpotlightProps() {
      return normalize.element({
        ...parts.spotlight.attrs,
        hidden: !open || !step?.target?.(),
        "data-instant": dataAttr(instant),
        style: {
          "--tour-layer": 1,
          "--spotlight-x": toPx(targetRect.x),
          "--spotlight-y": toPx(targetRect.y),
          "--spotlight-width": toPx(targetRect.width),
          "--spotlight-height": toPx(targetRect.height),
          position: "absolute",
          width: "var(--spotlight-width)",
          height: "var(--spotlight-height)",
          left: "var(--spotlight-x)",
          top: "var(--spotlight-y)",
          borderRadius: toPx(prop("spotlightRadius")),
          pointerEvents: "none",
          transitionDuration: instant ? "0ms" : undefined,
          transitionDelay: instant ? "0ms" : undefined,
        },
      })
    },

    getProgressTextProps() {
      return normalize.element({
        ...parts.progressText.attrs,
      })
    },

    getPositionerProps() {
      return normalize.element({
        ...parts.positioner.attrs,
        dir: prop("dir"),
        id: dom.getPositionerId(scope),
        "data-type": step?.type,
        "data-placement": placement,
        "data-side": placementSide,
        "data-instant": dataAttr(instant),
        style: {
          "--tour-layer": 2,
          ...(isTooltipStep(step) && {
            ...popperStyles.floating,
            ...(floatingOffset && {
              "--x": toPx(floatingOffset.x),
              "--y": toPx(floatingOffset.y),
            }),
            "--z-index": "calc(var(--tour-layer) + var(--tour-z-index))",
          }),
          ...(!open && { pointerEvents: "none" }),
        },
      })
    },

    getArrowProps() {
      return normalize.element({
        id: dom.getArrowId(scope),
        ...parts.arrow.attrs,
        dir: prop("dir"),
        style: {
          ...popperStyles.arrow,
          visibility: tooltipPositioned ? undefined : "hidden",
        },
        opacity: hasTarget ? undefined : 0,
      })
    },

    getArrowTipProps() {
      return normalize.element({
        ...parts.arrowTip.attrs,
        dir: prop("dir"),
        style: popperStyles.arrowTip,
      })
    },

    getContentProps() {
      return normalize.element({
        ...parts.content.attrs,
        id: dom.getContentId(scope),
        dir: prop("dir"),
        role: "dialog",
        "aria-modal": "true",
        "aria-live": "polite",
        "aria-atomic": "true",
        hidden: !open,
        "data-state": open ? "open" : "closed",
        "data-type": step?.type,
        "data-placement": placement,
        "data-side": placementSide,
        "data-step": step?.id,
        "aria-labelledby": dom.getTitleId(scope),
        "aria-describedby": dom.getDescriptionId(scope),
        tabIndex: -1,
        onKeyDown(event) {
          if (event.defaultPrevented) return
          if (!prop("keyboardNavigation")) return
          // let arrow keys move the caret in inputs rendered inside the step
          if (isEditableElement(getEventTarget(event))) return
          const isRtl = prop("dir") === "rtl"
          switch (event.key) {
            case "ArrowRight":
              if (!hasNextStep) return
              send({ type: isRtl ? "STEP.PREV" : "STEP.NEXT", src: "keydown" })
              break
            case "ArrowLeft":
              if (!hasPrevStep) return
              send({ type: isRtl ? "STEP.NEXT" : "STEP.PREV", src: "keydown" })
              break
            default:
              break
          }
        },
      })
    },

    getTitleProps() {
      return normalize.element({
        ...parts.title.attrs,
        id: dom.getTitleId(scope),
        "data-placement": hasTarget ? placement : "center",
        "data-side": hasTarget ? placementSide : undefined,
      })
    },

    getDescriptionProps() {
      return normalize.element({
        ...parts.description.attrs,
        id: dom.getDescriptionId(scope),
        "data-placement": hasTarget ? placement : "center",
        "data-side": hasTarget ? placementSide : undefined,
      })
    },

    getCloseTriggerProps() {
      return normalize.button({
        ...parts.closeTrigger.attrs,
        type: "button",
        "data-type": step?.type,
        "aria-label": translations.close,
        onClick: actionMap.dismiss,
      })
    },

    getActionTriggerProps(props) {
      const { action, attrs } = props.action

      let actionProps: Record<string, any> = {}

      switch (action) {
        case "next":
          actionProps = {
            "data-type": "next",
            disabled: !hasNextStep,
            "data-disabled": dataAttr(!hasNextStep),
            onClick: actionMap.next,
          }
          break

        case "prev":
          actionProps = {
            "data-type": "prev",
            disabled: !hasPrevStep,
            "data-disabled": dataAttr(!hasPrevStep),
            onClick: actionMap.prev,
          }
          break

        case "dismiss":
          actionProps = {
            "data-type": "close",
            onClick: actionMap.dismiss,
          }
          break

        case "skip":
          actionProps = {
            "data-type": "skip",
            onClick: actionMap.skip,
          }
          break

        default:
          actionProps = {
            "data-type": "custom",
            onClick() {
              if (typeof action === "function") {
                action(actionMap)
              }
            },
          }
          break
      }

      return normalize.button({
        ...parts.actionTrigger.attrs,
        type: "button",
        ...attrs,
        ...actionProps,
      })
    },
  }
}
