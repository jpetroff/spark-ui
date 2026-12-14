'use client'

import type { SegmentGroupProps } from '../../common/zag/date-input/index.ts'
import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { forwardRef } from 'react'
import { createSplitProps } from "@spark/shared/react/ark/utils/create-split-props.ts";
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { useFieldContext } from "@spark/field/react/ark/use-field-context.ts";
import { useDateInputContext } from "./use-date-input-context.ts";
import { DateInputSegmentGroupPropsProvider } from "./use-date-input-segment-group-props-context.ts";

export interface DateInputSegmentGroupBaseProps extends PolymorphicProps, SegmentGroupProps {}
export interface DateInputSegmentGroupProps extends HTMLProps<'div'>, DateInputSegmentGroupBaseProps {}

const splitSegmentGroupProps = createSplitProps<SegmentGroupProps>()

export const DateInputSegmentGroup = forwardRef<HTMLDivElement, DateInputSegmentGroupProps>((props, ref) => {
  const [segmentGroupProps, localProps] = splitSegmentGroupProps(props, ['index'])
  const dateInput = useDateInputContext()
  // spark: field binding. A surrounding Field's helper and error text describe this part.
  const field = useFieldContext()
  const mergedProps = mergeProps({ 'aria-describedby': field?.ariaDescribedby }, dateInput.getSegmentGroupProps(segmentGroupProps), localProps)
  return (
    <DateInputSegmentGroupPropsProvider value={segmentGroupProps}>
      <ark.div {...mergedProps} ref={ref} />
    </DateInputSegmentGroupPropsProvider>
  )
})

DateInputSegmentGroup.displayName = 'DateInputSegmentGroup'
