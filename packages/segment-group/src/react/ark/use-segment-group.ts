'use client'

import * as segmentGroup from '@spark/radio-group/common/zag/radio-group/index.ts'
import { type PropTypes, normalizeProps, useMachine } from '@spark/shared/react/zag/index.ts'
import { useId } from 'react'
import { useEnvironmentContext } from "@spark/shared/react/ark/providers/index.ts";
import { useLocaleContext } from "@spark/shared/react/ark/providers/index.ts";
import type { Optional } from "@spark/shared/react/ark/types.ts";
import { useFieldsetContext } from "@spark/fieldset/react/ark/use-fieldset-context.ts";

export interface UseSegmentGroupProps extends Optional<Omit<segmentGroup.Props, 'dir' | 'getRootNode'>, 'id'> {}
export interface UseSegmentGroupReturn extends segmentGroup.Api<PropTypes> {}

export const useSegmentGroup = (props?: UseSegmentGroupProps): UseSegmentGroupReturn => {
  const fieldset = useFieldsetContext()
  const id = useId()
  const { getRootNode } = useEnvironmentContext()
  const { dir } = useLocaleContext()

  const machineProps: segmentGroup.Props = {
    id,
    dir,
    getRootNode,
    // spark: fieldset binding, as RadioGroup does. A surrounding Fieldset's legend names the group.
    ...(fieldset && {
      ids: { label: fieldset.ids?.legend },
      disabled: fieldset.disabled,
      invalid: fieldset.invalid,
    }),
    ...props,
  }

  const service = useMachine(segmentGroup.machine, machineProps)
  return segmentGroup.connect(service, normalizeProps)
}
