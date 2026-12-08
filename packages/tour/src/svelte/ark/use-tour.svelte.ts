import { useEnvironmentContext } from "@spark/shared/svelte/ark/providers/index.ts";
import { useLocaleContext } from "@spark/shared/svelte/ark/providers/index.ts";
import type { Accessor } from "@spark/shared/svelte/ark/types.ts";
import type { Optional } from "@spark/shared/svelte/ark/types.ts";
import { type PropTypes, normalizeProps, useMachine } from '@spark/shared/svelte/zag/index.ts'
import * as tour from '../../common/zag/tour/index.ts'
import { type MaybeFunction, runIfFn } from '@spark/shared/common/zag/utils/index.ts'

export interface UseTourProps extends Optional<Omit<tour.Props, 'dir' | 'getRootNode'>, 'id'> {}

export interface UseTourReturn extends Accessor<tour.Api<PropTypes>> {}

export const useTour = (props: MaybeFunction<UseTourProps> = {}): UseTourReturn => {
  const env = useEnvironmentContext() ?? {}
  const locale = useLocaleContext() ?? {}

  const machineProps = $derived.by(() => {
    const resolvedProps = runIfFn(props)
    return {
      dir: locale().dir,
      getRootNode: env().getRootNode,
      ...resolvedProps,
    }
  })

  const service = useMachine(tour.machine, () => machineProps)
  const api = $derived(tour.connect(service, normalizeProps))

  return () => api
}
