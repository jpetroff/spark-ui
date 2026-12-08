'use client'

import { type PropTypes, normalizeProps, useMachine } from '@spark/shared/react/zag/index.ts'
import * as steps from '../../common/zag/steps/index.ts'
import { useId } from 'react'
import { useEnvironmentContext } from "@spark/shared/react/ark/providers/index.ts";
import { useLocaleContext } from "@spark/shared/react/ark/providers/index.ts";
import type { Optional } from "@spark/shared/react/ark/types.ts";

export interface UseStepsProps extends Optional<Omit<steps.Props, 'dir' | 'getRootNode'>, 'id'> {}

export interface UseStepsReturn extends steps.Api<PropTypes> {}

export function useSteps(props?: UseStepsProps): UseStepsReturn {
  const id = useId()
  const { getRootNode } = useEnvironmentContext()
  const { dir } = useLocaleContext()

  const machineProps: steps.Props = {
    id,
    dir,
    getRootNode,
    ...props,
  }

  const service = useMachine(steps.machine, machineProps)
  return steps.connect<PropTypes>(service, normalizeProps)
}
