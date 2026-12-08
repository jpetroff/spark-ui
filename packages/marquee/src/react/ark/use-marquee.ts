'use client'

import * as marquee from '../../common/zag/marquee/index.ts'
import { type PropTypes, normalizeProps, useMachine } from '@spark/shared/react/zag/index.ts'
import { useId } from 'react'
import { useEnvironmentContext } from "@spark/shared/react/ark/providers/index.ts";
import { useLocaleContext } from "@spark/shared/react/ark/providers/index.ts";
import type { Optional } from "@spark/shared/react/ark/types.ts";

export interface UseMarqueeProps extends Optional<Omit<marquee.Props, 'dir' | 'getRootNode'>, 'id'> {}
export interface UseMarqueeReturn extends marquee.Api<PropTypes> {}

export const useMarquee = (props?: UseMarqueeProps): UseMarqueeReturn => {
  const id = useId()
  const { getRootNode } = useEnvironmentContext()
  const { dir } = useLocaleContext()

  const context: marquee.Props = {
    id,
    dir,
    getRootNode,
    ...props,
  }

  const service = useMachine(marquee.machine, context)
  return marquee.connect(service, normalizeProps)
}
