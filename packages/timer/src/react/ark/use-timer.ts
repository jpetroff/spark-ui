'use client'

import { type PropTypes, normalizeProps, useMachine } from '@spark/shared/react/zag/index.ts'
import * as timer from '../../common/zag/timer/index.ts'
import { useId } from 'react'
import { useEnvironmentContext } from "@spark/shared/react/ark/providers/index.ts";
import type { Optional } from "@spark/shared/react/ark/types.ts";

export interface UseTimerProps extends Optional<Omit<timer.Props, 'dir' | 'getRootNode'>, 'id'> {}

export interface UseTimerReturn extends timer.Api<PropTypes> {}

export const useTimer = (props?: UseTimerProps): UseTimerReturn => {
  const id = useId()
  const { getRootNode } = useEnvironmentContext()

  const machineProps: timer.Props = {
    id,
    getRootNode,
    ...props,
  }

  const service = useMachine(timer.machine, machineProps)

  return timer.connect(service, normalizeProps)
}
