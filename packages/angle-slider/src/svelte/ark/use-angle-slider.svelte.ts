import { useEnvironmentContext } from "@spark/shared/svelte/ark/providers/environment/use-environment-context.ts";
import { useLocaleContext } from "@spark/shared/svelte/ark/providers/locale/use-locale-context.ts";
import type { Accessor } from "@spark/shared/svelte/ark/types.ts";
import * as angleSlider from '../../common/zag/angle-slider/index.ts'
import { type PropTypes, normalizeProps, useMachine } from '@spark/shared/svelte/zag/index.ts'
import { type MaybeFunction, runIfFn } from '@spark/shared/common/zag/utils/index.ts'

export interface UseAngleSliderProps extends Omit<angleSlider.Props, 'dir' | 'getRootNode'> {}
export interface UseAngleSliderReturn extends Accessor<angleSlider.Api<PropTypes>> {}

export const useAngleSlider = (props: MaybeFunction<UseAngleSliderProps>) => {
  const env = useEnvironmentContext()
  const locale = useLocaleContext()

  const machineProps = $derived.by(() => {
    const resolvedProps = runIfFn(props)
    return {
      dir: locale().dir,
      getRootNode: env().getRootNode,
      ...resolvedProps,
    }
  })

  const service = useMachine(angleSlider.machine, () => machineProps)
  const api = $derived(angleSlider.connect(service, normalizeProps))
  return () => api
}
