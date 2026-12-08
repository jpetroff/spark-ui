'use client'

import { mergeProps } from '@spark/shared/react/zag/index.ts'
import type { ResizeTriggerProps } from '../../common/zag/splitter/index.ts'
import { forwardRef } from 'react'
import type { Assign } from "@spark/shared/react/ark/types.ts";
import { createSplitProps } from "@spark/shared/react/ark/utils/create-split-props.ts";
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { useSplitterContext } from "./use-splitter-context.ts";
import { SplitterResizeTriggerPropsProvider } from "./use-splitter-resize-trigger-props-context.ts";

export interface SplitterResizeTriggerBaseProps extends ResizeTriggerProps, PolymorphicProps {}
export interface SplitterResizeTriggerProps extends Assign<HTMLProps<'button'>, SplitterResizeTriggerBaseProps> {}

const splitResizeTriggerProps = createSplitProps<ResizeTriggerProps>()

export const SplitterResizeTrigger = forwardRef<HTMLButtonElement, SplitterResizeTriggerProps>((props, ref) => {
  const [triggerProps, localProps] = splitResizeTriggerProps(props, ['disabled', 'id'])
  const splitter = useSplitterContext()
  const mergedProps = mergeProps(splitter.getResizeTriggerProps(triggerProps), localProps)

  return (
    <SplitterResizeTriggerPropsProvider value={triggerProps}>
      <ark.button ref={ref} {...mergedProps} />
    </SplitterResizeTriggerPropsProvider>
  )
})

SplitterResizeTrigger.displayName = 'SplitterResizeTrigger'
