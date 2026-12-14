import { useEnvironmentContext } from "@spark/shared/svelte/ark/providers/environment/use-environment-context.ts";
import { useLocaleContext } from "@spark/shared/svelte/ark/providers/locale/use-locale-context.ts";
import type { Accessor } from "@spark/shared/svelte/ark/types.ts";
import { useFieldContext } from "@spark/field/svelte/ark/use-field-context.ts";
import * as slider from '../../common/zag/slider/index.ts'
import { type PropTypes, normalizeProps, useMachine } from '@spark/shared/svelte/zag/index.ts'
import { type MaybeFunction, runIfFn } from '@spark/shared/common/zag/utils/index.ts'

export interface UseSliderProps extends Omit<slider.Props, 'dir' | 'getRootNode'> {}
export interface UseSliderReturn extends Accessor<slider.Api<PropTypes>> {}

export const useSlider = (props: MaybeFunction<UseSliderProps>) => {
  const env = useEnvironmentContext()
  const locale = useLocaleContext()
  const field = useFieldContext()

  const machineProps = $derived.by(() => {
    const resolvedProps = runIfFn(props)
    const fieldApi = field?.()
    return {
      dir: locale().dir,
      getRootNode: env().getRootNode,
      // spark: field binding. A surrounding Field names this control and shares its state.
      ...(fieldApi && {
        ids: { label: fieldApi.ids.label, hiddenInput: (index: number) => (index === 0 ? fieldApi.ids.control : `${fieldApi.ids.control}::${index}`) },
        disabled: fieldApi.disabled,
        readOnly: fieldApi.readOnly,
        invalid: fieldApi.invalid,
      }),
      ...resolvedProps,
    }
  })

  const service = useMachine(slider.machine, () => machineProps)
  const api = $derived(slider.connect(service, normalizeProps))
  return () => api
}
