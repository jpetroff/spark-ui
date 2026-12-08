'use client'

import { type PropTypes, normalizeProps, useMachine } from '@spark/shared/react/zag/index.ts'
import * as navigationMenu from '../../common/zag/navigation-menu/index.ts'
import { useId } from 'react'
import { useEnvironmentContext } from "@spark/shared/react/ark/providers/index.ts";
import { useLocaleContext } from "@spark/shared/react/ark/providers/index.ts";
import type { Optional } from "@spark/shared/react/ark/types.ts";

export interface UseNavigationMenuProps extends Optional<Omit<navigationMenu.Props, 'dir' | 'getRootNode'>, 'id'> {}

export interface UseNavigationMenuReturn extends navigationMenu.Api<PropTypes> {}

export const useNavigationMenu = (props?: UseNavigationMenuProps): UseNavigationMenuReturn => {
  const id = useId()
  const { getRootNode } = useEnvironmentContext()
  const { dir } = useLocaleContext()

  const machineProps: navigationMenu.Props = {
    id,
    dir,
    getRootNode,
    ...props,
  }

  const service = useMachine(navigationMenu.machine, machineProps)
  return navigationMenu.connect(service, normalizeProps)
}
