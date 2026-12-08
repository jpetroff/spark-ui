'use client'

import * as imageCropper from '../../common/zag/image-cropper/index.ts'
import { type PropTypes, normalizeProps, useMachine } from '@spark/shared/react/zag/index.ts'
import { useId } from 'react'
import { useEnvironmentContext } from "@spark/shared/react/ark/providers/index.ts";
import { useLocaleContext } from "@spark/shared/react/ark/providers/index.ts";
import type { Optional } from "@spark/shared/react/ark/types.ts";

export interface UseImageCropperProps extends Optional<Omit<imageCropper.Props, 'dir' | 'getRootNode'>, 'id'> {}

export interface UseImageCropperReturn extends imageCropper.Api<PropTypes> {}

export const useImageCropper = (props?: UseImageCropperProps): UseImageCropperReturn => {
  const id = useId()
  const { dir } = useLocaleContext()
  const { getRootNode } = useEnvironmentContext()

  const machineProps: imageCropper.Props = {
    id,
    dir,
    getRootNode,
    ...props,
  }

  const service = useMachine(imageCropper.machine, machineProps)
  return imageCropper.connect(service, normalizeProps)
}
