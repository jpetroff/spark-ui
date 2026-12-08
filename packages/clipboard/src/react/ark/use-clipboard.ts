'use client'

import * as clipboard from '../../common/zag/clipboard/index.ts'
import { type PropTypes, normalizeProps, useMachine } from '@spark/shared/react/zag/index.ts'
import { useId } from 'react'
import { useEnvironmentContext } from "@spark/shared/react/ark/providers/environment/use-environment-context.ts";
import type { Optional } from "@spark/shared/react/ark/types.ts";

export interface UseClipboardProps extends Optional<Omit<clipboard.Props, 'getRootNode'>, 'id'> {}
export interface UseClipboardReturn extends clipboard.Api<PropTypes> {}

export const useClipboard = (props?: UseClipboardProps): UseClipboardReturn => {
  const id = useId()
  const { getRootNode } = useEnvironmentContext()

  const machineProps: clipboard.Props = {
    id,
    getRootNode,
    ...props,
  }

  const service = useMachine(clipboard.machine, machineProps)
  return clipboard.connect(service, normalizeProps)
}
