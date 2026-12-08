'use client'

import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { forwardRef } from 'react'
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { useSplitterContext } from "./use-splitter-context.ts";
import { useSplitterResizeTriggerPropsContext } from "./use-splitter-resize-trigger-props-context.ts";

export interface SplitterResizeTriggerIndicatorBaseProps extends PolymorphicProps {}
export interface SplitterResizeTriggerIndicatorProps
  extends HTMLProps<'div'>, SplitterResizeTriggerIndicatorBaseProps {}

export const SplitterResizeTriggerIndicator = forwardRef<HTMLDivElement, SplitterResizeTriggerIndicatorProps>(
  (props, ref) => {
    const splitter = useSplitterContext()
    const triggerProps = useSplitterResizeTriggerPropsContext()
    const mergedProps = mergeProps(splitter.getResizeTriggerIndicator(triggerProps), props)

    return <ark.div ref={ref} {...mergedProps} />
  },
)

SplitterResizeTriggerIndicator.displayName = 'SplitterResizeTriggerIndicator'
