import type { Accessor } from "@spark/shared/svelte/ark/types.ts";
import { useFieldContext } from "@spark/field/svelte/ark/use-field-context.ts";
import type { Optional } from "@spark/shared/svelte/ark/types.ts";
import * as datePicker from '../../common/zag/date-picker/index.ts'
import { type PropTypes, normalizeProps, useMachine } from '@spark/shared/svelte/zag/index.ts'
import { type MaybeFunction, runIfFn } from '@spark/shared/common/zag/utils/index.ts'
import { useEnvironmentContext } from "@spark/shared/svelte/ark/providers/index.ts";
import { useLocaleContext } from "@spark/shared/svelte/ark/providers/index.ts";

export interface UseDatePickerProps extends Optional<Omit<datePicker.Props, 'dir' | 'getRootNode'>, 'id'> {}

export interface UseDatePickerReturn extends Accessor<datePicker.Api<PropTypes>> {}

export const useDatePicker = (props?: MaybeFunction<UseDatePickerProps>): UseDatePickerReturn => {
  const env = useEnvironmentContext()
  const locale = useLocaleContext()
  const field = useFieldContext()

  const machineProps = $derived.by(() => {
    const resolvedProps = runIfFn(props)
    const fieldApi = field?.()
    return {
      dir: locale().dir,
      locale: locale().locale,
      getRootNode: env().getRootNode,
      // spark: field binding. A surrounding Field names this control and shares its state.
      ...(fieldApi && {
        ids: { label: () => fieldApi.ids.label, input: (index: number) => (index === 0 ? fieldApi.ids.control : `${fieldApi.ids.control}::${index}`) },
        disabled: fieldApi.disabled,
        readOnly: fieldApi.readOnly,
        required: fieldApi.required,
        invalid: fieldApi.invalid,
      }),
      ...resolvedProps,
    }
  })

  const service = useMachine(datePicker.machine, () => machineProps)
  const api = $derived(datePicker.connect(service, normalizeProps))

  return () => api
}
