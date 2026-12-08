import { useEnvironmentContext } from "@spark/shared/svelte/ark/providers/index.ts";
import { useLocaleContext } from "@spark/shared/svelte/ark/providers/index.ts";
import type { Accessor } from "@spark/shared/svelte/ark/types.ts";
import type { Optional } from "@spark/shared/svelte/ark/types.ts";
import { runIfFn } from "@spark/shared/svelte/ark/utils/run-if-fn.ts";
import { type PropTypes, normalizeProps, useMachine } from '@spark/shared/svelte/zag/index.ts'
import * as tagsInput from '../../common/zag/tags-input/index.ts'
import { type MaybeFunction, ensureProps } from '@spark/shared/common/zag/utils/index.ts'
import { useFieldContext } from "@spark/field/svelte/ark/use-field-context.ts";

export interface UseTagsInputProps extends Optional<Omit<tagsInput.Props, 'dir' | 'getRootNode'>, 'id'> {}
export interface UseTagsInputReturn extends Accessor<tagsInput.Api<PropTypes>> {}

export const useTagsInput = (inProps: MaybeFunction<UseTagsInputProps> = {}): UseTagsInputReturn => {
  const props = $derived.by<UseTagsInputProps>(() => {
    const resolvedProps = runIfFn(inProps)
    ensureProps(resolvedProps, ['id'])
    return resolvedProps
  })

  const env = useEnvironmentContext()
  const locale = useLocaleContext()
  const field = useFieldContext()

  const machineProps = $derived<UseTagsInputProps>({
    ids: {
      label: field?.()?.ids.label,
      hiddenInput: field?.()?.ids.control,
    },
    // @ts-expect-error - TODO: dir is not a valid prop
    dir: locale().dir,
    disabled: field?.()?.disabled,
    invalid: field?.()?.invalid,
    readOnly: field?.()?.readOnly,
    required: field?.()?.required,
    getRootNode: env().getRootNode,
    ...props,
  })

  const service = useMachine(tagsInput.machine, () => machineProps)
  const api = $derived(tagsInput.connect(service, normalizeProps))

  return () => api
}
