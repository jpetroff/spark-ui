import { useEnvironmentContext } from "@spark/shared/svelte/ark/providers/environment/use-environment-context.ts";
import { useLocaleContext } from "@spark/shared/svelte/ark/providers/locale/use-locale-context.ts";
import type { Accessor } from "@spark/shared/svelte/ark/types.ts";
import * as marquee from '../../common/zag/marquee/index.ts'
import { type PropTypes, normalizeProps, useMachine } from '@spark/shared/svelte/zag/index.ts'
import { type MaybeFunction, runIfFn } from '@spark/shared/common/zag/utils/index.ts'

export interface UseMarqueeProps extends Omit<marquee.Props, 'dir' | 'getRootNode'> {}
export interface UseMarqueeReturn extends Accessor<marquee.Api<PropTypes>> {}

export const useMarquee = (props: MaybeFunction<UseMarqueeProps>) => {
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

  const service = useMachine(marquee.machine, () => machineProps)
  const api = $derived(marquee.connect(service, normalizeProps))
  return () => api
}
