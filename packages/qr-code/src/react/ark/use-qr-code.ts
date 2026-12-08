'use client'

import * as qrcode from '../../common/zag/qr-code/index.ts'
import { type PropTypes, normalizeProps, useMachine } from '@spark/shared/react/zag/index.ts'
import { useId } from 'react'
import { useEnvironmentContext } from "@spark/shared/react/ark/providers/index.ts";
import { useLocaleContext } from "@spark/shared/react/ark/providers/index.ts";
import type { Optional } from "@spark/shared/react/ark/types.ts";

export interface UseQrCodeProps extends Optional<Omit<qrcode.Props, 'dir' | 'getRootNode'>, 'id'> {}
export interface UseQrCodeReturn extends qrcode.Api<PropTypes> {}

export const useQrCode = (props?: UseQrCodeProps): UseQrCodeReturn => {
  const id = useId()
  const { getRootNode } = useEnvironmentContext()
  const { dir } = useLocaleContext()

  const machineProps: qrcode.Props = {
    id,
    dir,
    getRootNode,
    ...props,
  }

  const service = useMachine(qrcode.machine, machineProps)
  return qrcode.connect(service, normalizeProps)
}
