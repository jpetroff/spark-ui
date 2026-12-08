'use client'

import * as drawer from '../../common/zag/drawer/index.ts'
import { type PropTypes, normalizeProps, useMachine } from '@spark/shared/react/zag/index.ts'
import { useId } from 'react'
import { useEnvironmentContext } from "@spark/shared/react/ark/providers/index.ts";
import { useLocaleContext } from "@spark/shared/react/ark/providers/index.ts";
import type { Optional } from "@spark/shared/react/ark/types.ts";
import { useDrawerStackStore } from "./use-drawer-stack-store.ts";

export interface UseDrawerProps extends Optional<Omit<drawer.Props, 'dir' | 'getRootNode' | 'defaultSnapPoint'>, 'id'> {
  defaultSnapPoint?: drawer.SnapPoint | undefined
}
export interface UseDrawerReturn extends drawer.Api<PropTypes> {}

export const useDrawer = (props?: UseDrawerProps): UseDrawerReturn => {
  const id = useId()
  const { getRootNode } = useEnvironmentContext()
  const { dir } = useLocaleContext()
  const stack = useDrawerStackStore()

  const context = {
    id,
    dir,
    getRootNode,
    stack,
    ...props,
  }

  const service = useMachine(drawer.machine, context as any)
  return drawer.connect(service, normalizeProps)
}
