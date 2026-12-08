'use client'

import type { ResizeTriggerProps } from '../../common/zag/splitter/index.ts'
import { createContext } from "@spark/shared/react/ark/utils/create-context.ts";

export const [SplitterResizeTriggerPropsProvider, useSplitterResizeTriggerPropsContext] =
  createContext<ResizeTriggerProps>({
    name: 'SplitterResizeTriggerPropsContext',
    hookName: 'useSplitterResizeTriggerPropsContext',
    providerName: '<SplitterResizeTriggerPropsProvider />',
  })
