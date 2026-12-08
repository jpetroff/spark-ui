'use client'

import type { SegmentProps } from '../../common/zag/date-input/index.ts'
import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { forwardRef } from 'react'
import { createSplitProps } from "@spark/shared/react/ark/utils/create-split-props.ts";
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { useDateInputContext } from "./use-date-input-context.ts";
import { useDateInputSegmentGroupPropsContext } from "./use-date-input-segment-group-props-context.ts";

export interface DateInputSegmentBaseProps extends PolymorphicProps, Pick<SegmentProps, 'segment'> {}

export interface DateInputSegmentProps extends HTMLProps<'span'>, DateInputSegmentBaseProps {}

const splitSegmentProps = createSplitProps<Pick<SegmentProps, 'segment'>>()

export const DateInputSegment = forwardRef<HTMLSpanElement, DateInputSegmentProps>((props, ref) => {
  const [segmentProps, localProps] = splitSegmentProps(props, ['segment'])
  const segmentGroupProps = useDateInputSegmentGroupPropsContext()
  const dateInput = useDateInputContext()
  const mergedProps = mergeProps(
    dateInput.getSegmentProps({ ...segmentProps, index: segmentGroupProps.index }),
    localProps,
  )
  return (
    <ark.span {...mergedProps} ref={ref}>
      {segmentProps.segment.text}
    </ark.span>
  )
})

DateInputSegment.displayName = 'DateInputSegment'
