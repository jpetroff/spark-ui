'use client'

import { createContext } from "@spark/shared/react/ark/utils/create-context.ts";
import type { SegmentGroupProps } from '../../common/zag/date-input/index.ts'

export interface UseDateInputSegmentGroupPropsContext extends SegmentGroupProps {}

export const [DateInputSegmentGroupPropsProvider, useDateInputSegmentGroupPropsContext] =
  createContext<UseDateInputSegmentGroupPropsContext>({
    name: 'DateInputSegmentGroupPropsContext',
    hookName: 'useDateInputSegmentGroupPropsContext',
    providerName: '<DateInput.SegmentGroup />',
    strict: true,
  })
