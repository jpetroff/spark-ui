'use client'

import * as datePicker from '../../common/zag/date-picker/index.ts'
import { type PropTypes, normalizeProps, useMachine } from '@spark/shared/react/zag/index.ts'
import { useId } from 'react'
import { useEnvironmentContext } from "@spark/shared/react/ark/providers/index.ts";
import { useLocaleContext } from "@spark/shared/react/ark/providers/index.ts";
import type { Optional } from "@spark/shared/react/ark/types.ts";
import { useFieldContext } from "@spark/field/react/ark/use-field-context.ts";

export interface UseDatePickerProps extends Optional<Omit<datePicker.Props, 'dir' | 'getRootNode'>, 'id'> {}

export interface UseDatePickerReturn extends datePicker.Api<PropTypes> {}

export const useDatePicker = (props?: UseDatePickerProps): UseDatePickerReturn => {
  const id = useId()
  const { getRootNode } = useEnvironmentContext()
  const { dir, locale } = useLocaleContext()

  const field = useFieldContext()
  const machineProps: datePicker.Props = {
    id,
    dir,
    locale,
    getRootNode,
    // spark: field binding. A surrounding Field names this control and shares its state.
    ...(field && {
      ids: { label: () => field.ids.label, input: (index: number) => (index === 0 ? field.ids.control : `${field.ids.control}::${index}`) },
      disabled: field.disabled,
      readOnly: field.readOnly,
      required: field.required,
      invalid: field.invalid,
    }),
    ...props,
  }

  const service = useMachine(datePicker.machine, machineProps)
  return datePicker.connect(service, normalizeProps)
}
