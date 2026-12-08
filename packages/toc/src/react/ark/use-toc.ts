import { type PropTypes, normalizeProps, useMachine } from '@spark/shared/react/zag/index.ts'
import * as toc from '../../common/zag/toc/index.ts'
import { useId } from 'react'
import { useEnvironmentContext } from "@spark/shared/react/ark/providers/index.ts";
import { useLocaleContext } from "@spark/shared/react/ark/providers/index.ts";
import type { Optional } from "@spark/shared/react/ark/types.ts";

export interface UseTocProps extends Optional<Omit<toc.Props, 'dir' | 'getRootNode'>, 'id'> {}

export interface UseTocReturn extends toc.Api<PropTypes> {}

export const useToc = (props?: UseTocProps): UseTocReturn => {
  const id = useId()
  const { getRootNode } = useEnvironmentContext()
  const { dir } = useLocaleContext()

  const machineProps = {
    id,
    dir,
    getRootNode,
    items: [],
    ...props,
  } as toc.Props

  const service = useMachine(toc.machine as any, machineProps)
  return toc.connect(service as any, normalizeProps)
}
