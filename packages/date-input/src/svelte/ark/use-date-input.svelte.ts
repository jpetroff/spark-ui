import type { Accessor } from "@spark/shared/svelte/ark/types.ts";
import { useFieldContext } from "@spark/field/svelte/ark/use-field-context.ts";
import type { Optional } from "@spark/shared/svelte/ark/types.ts";
import * as dateInput from '../../common/zag/date-input/index.ts'
import { type PropTypes, normalizeProps, useMachine } from '@spark/shared/svelte/zag/index.ts'
import { type MaybeFunction, runIfFn } from '@spark/shared/common/zag/utils/index.ts'
import { useEnvironmentContext } from "@spark/shared/svelte/ark/providers/index.ts";
import { useLocaleContext } from "@spark/shared/svelte/ark/providers/index.ts";

export interface UseDateInputProps extends Optional<Omit<dateInput.Props, 'dir' | 'getRootNode'>, 'id'> {}

export interface UseDateInputReturn extends Accessor<dateInput.Api<PropTypes>> {}

export const useDateInput = (props?: MaybeFunction<UseDateInputProps>): UseDateInputReturn => {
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
        ids: { label: () => fieldApi.ids.label, hiddenInput: (index: number) => (index === 0 ? fieldApi.ids.control : `${fieldApi.ids.control}::${index}`) },
        disabled: fieldApi.disabled,
        readOnly: fieldApi.readOnly,
        required: fieldApi.required,
        invalid: fieldApi.invalid,
      }),
      ...resolvedProps,
    }
  })

  const service = useMachine(dateInput.machine, () => machineProps)
  const api = $derived(dateInput.connect(service, normalizeProps))

  return () => api
}
