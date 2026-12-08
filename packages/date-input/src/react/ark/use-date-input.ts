'use client'

import * as dateInput from '../../common/zag/date-input/index.ts'
import { normalizeProps, useMachine } from '@spark/shared/react/zag/index.ts'
import { useId } from 'react'
import { useEnvironmentContext } from "@spark/shared/react/ark/providers/index.ts";
import { useLocaleContext } from "@spark/shared/react/ark/providers/index.ts";
import type { Optional } from "@spark/shared/react/ark/types.ts";

export interface UseDateInputProps extends Optional<dateInput.Props, 'id'> {}
export type UseDateInputReturn = ReturnType<typeof useDateInput>

export const useDateInput = (props: UseDateInputProps = {}): dateInput.Api => {
  const id = useId()
  const { dir, locale } = useLocaleContext()
  const { getRootNode } = useEnvironmentContext()
  const context: dateInput.Props = { id, dir, locale, getRootNode, ...props }
  const service = useMachine(dateInput.machine, context)
  return dateInput.connect(service, normalizeProps)
}
