'use client'

import * as accordion from '../../common/zag/accordion/index.ts'
import { type PropTypes, normalizeProps, useMachine } from '@spark/shared/react/zag/index.ts'
import { useId } from 'react'
import { useEnvironmentContext } from "@spark/shared/react/ark/providers/index.ts";
import { useLocaleContext } from "@spark/shared/react/ark/providers/index.ts";
import type { Optional } from "@spark/shared/react/ark/types.ts";

export interface UseAccordionProps extends Optional<Omit<accordion.Props, 'dir' | 'getRootNode'>, 'id'> {}
export interface UseAccordionReturn extends accordion.Api<PropTypes> {}

export const useAccordion = (props?: UseAccordionProps): UseAccordionReturn => {
  const id = useId()
  const { getRootNode } = useEnvironmentContext()
  const { dir } = useLocaleContext()

  const machineProps: accordion.Props = {
    id,
    dir,
    getRootNode,
    ...props,
  }

  const service = useMachine(accordion.machine, machineProps)
  return accordion.connect(service, normalizeProps)
}
