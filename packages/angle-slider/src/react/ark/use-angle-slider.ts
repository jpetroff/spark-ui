'use client'

import * as angleSlider from '../../common/zag/angle-slider/index.ts'
import { type PropTypes, normalizeProps, useMachine } from '@spark/shared/react/zag/index.ts'
import { useId } from 'react'
import { useEnvironmentContext } from "@spark/shared/react/ark/providers/index.ts";
import { useLocaleContext } from "@spark/shared/react/ark/providers/index.ts";
import type { Optional } from "@spark/shared/react/ark/types.ts";
import { useFieldContext } from "@spark/field/react/ark/use-field-context.ts";

export interface UseAngleSliderProps extends Optional<Omit<angleSlider.Props, 'dir' | 'getRootNode'>, 'id'> {}
export interface UseAngleSliderReturn extends angleSlider.Api<PropTypes> {}

export const useAngleSlider = (props?: UseAngleSliderProps): UseAngleSliderReturn => {
  const id = useId()
  const { getRootNode } = useEnvironmentContext()
  const { dir } = useLocaleContext()

  const field = useFieldContext()
  const machineProps: angleSlider.Props = {
    id,
    dir,
    getRootNode,
    // spark: field binding. A surrounding Field names this control and shares its state.
    ...(field && {
      ids: { label: field.ids.label, hiddenInput: field.ids.control },
      disabled: field.disabled,
      readOnly: field.readOnly,
      invalid: field.invalid,
    }),
    ...props,
  }

  const service = useMachine(angleSlider.machine, machineProps)
  return angleSlider.connect(service, normalizeProps)
}
