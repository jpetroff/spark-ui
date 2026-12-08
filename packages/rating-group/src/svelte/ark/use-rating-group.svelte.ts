import * as rating from '../../common/zag/rating-group/index.ts'
import { type PropTypes, normalizeProps, useMachine } from '@spark/shared/svelte/zag/index.ts'
import { type MaybeFunction, runIfFn } from '@spark/shared/common/zag/utils/index.ts'
import { useEnvironmentContext } from "@spark/shared/svelte/ark/providers/index.ts";
import { useLocaleContext } from "@spark/shared/svelte/ark/providers/index.ts";
import type { Accessor } from "@spark/shared/svelte/ark/types.ts";
import type { Optional } from "@spark/shared/svelte/ark/types.ts";
import { useFieldContext } from "@spark/field/svelte/ark/use-field-context.ts";

export interface UseRatingGroupProps extends Optional<Omit<rating.Props, 'dir' | 'getRootNode'>, 'id'> {}
export interface UseRatingGroupReturn extends Accessor<rating.Api<PropTypes>> {}

export const useRatingGroup = (props: MaybeFunction<UseRatingGroupProps>): UseRatingGroupReturn => {
  const env = useEnvironmentContext()
  const locale = useLocaleContext()
  const field = useFieldContext()

  const resolvedProps = $derived.by(() => {
    const localProps = runIfFn(props)
    return {
      ids: {
        label: field?.()?.ids.label,
        hiddenInput: field?.()?.ids.control,
        ...localProps.ids,
      },
      dir: locale().dir,
      disabled: field?.()?.disabled ?? localProps.disabled,
      readOnly: field?.()?.readOnly ?? localProps.readOnly,
      required: field?.()?.required ?? localProps.required,
      getRootNode: env().getRootNode,
      ...localProps,
    }
  })

  const service = useMachine(rating.machine, () => resolvedProps)
  const api = $derived(rating.connect(service, normalizeProps))
  return () => api
}
