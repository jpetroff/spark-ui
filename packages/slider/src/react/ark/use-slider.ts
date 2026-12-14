'use client'

import { type PropTypes, normalizeProps, useMachine } from '@spark/shared/react/zag/index.ts'
import * as slider from '../../common/zag/slider/index.ts'
import { useId } from 'react'
import { useEnvironmentContext } from "@spark/shared/react/ark/providers/index.ts";
import { useLocaleContext } from "@spark/shared/react/ark/providers/index.ts";
import type { Optional } from "@spark/shared/react/ark/types.ts";
import { useFieldContext } from "@spark/field/react/ark/use-field-context.ts";

export interface UseSliderProps extends Optional<Omit<slider.Props, 'dir' | 'getRootNode'>, 'id'> {}
export interface UseSliderReturn extends slider.Api<PropTypes> {}

export const useSlider = (props?: UseSliderProps): UseSliderReturn => {
  const id = useId()
  const { getRootNode } = useEnvironmentContext()
  const { dir } = useLocaleContext()

  const field = useFieldContext()
  const machineProps: slider.Props = {
    id,
    dir,
    getRootNode,
    // spark: field binding. A surrounding Field names this control and shares its state.
    ...(field && {
      ids: { label: field.ids.label, hiddenInput: (index: number) => (index === 0 ? field.ids.control : `${field.ids.control}::${index}`) },
      disabled: field.disabled,
      readOnly: field.readOnly,
      invalid: field.invalid,
    }),
    ...props,
  }

  const service = useMachine(slider.machine, machineProps)
  return slider.connect(service, normalizeProps)
}
