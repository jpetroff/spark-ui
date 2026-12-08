import { useEnvironmentContext } from "@spark/shared/svelte/ark/providers/environment/use-environment-context.ts";
import { useLocaleContext } from "@spark/shared/svelte/ark/providers/locale/use-locale-context.ts";
import type { Accessor } from "@spark/shared/svelte/ark/types.ts";
import type { Optional } from "@spark/shared/svelte/ark/types.ts";
import * as drawer from '../../common/zag/drawer/index.ts'
import { type PropTypes, normalizeProps, useMachine } from '@spark/shared/svelte/zag/index.ts'
import { type MaybeFunction, runIfFn } from '@spark/shared/common/zag/utils/index.ts'
import { useDrawerStackStore } from "./use-drawer-stack-store.ts";

export interface UseDrawerProps extends Optional<Omit<drawer.Props, 'dir' | 'getRootNode' | 'defaultSnapPoint'>, 'id'> {
  defaultSnapPoint?: drawer.SnapPoint | undefined
}
export interface UseDrawerReturn extends Accessor<drawer.Api<PropTypes>> {}

export const useDrawer = (props: MaybeFunction<UseDrawerProps>): UseDrawerReturn => {
  const env = useEnvironmentContext()
  const locale = useLocaleContext()
  const stack = useDrawerStackStore()

  const machineProps = $derived.by(() => {
    const resolvedProps = runIfFn(props)
    return {
      dir: locale().dir,
      getRootNode: env().getRootNode,
      stack,
      ...resolvedProps,
    }
  })

  const service = useMachine(drawer.machine, () => machineProps)
  const api = $derived(drawer.connect(service, normalizeProps))
  return () => api
}
