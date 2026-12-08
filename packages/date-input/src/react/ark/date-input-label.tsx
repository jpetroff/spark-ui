'use client'

import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { forwardRef } from 'react'
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { useDateInputContext } from "./use-date-input-context.ts";

export interface DateInputLabelBaseProps extends PolymorphicProps {}
export interface DateInputLabelProps extends HTMLProps<'label'>, DateInputLabelBaseProps {}

export const DateInputLabel = forwardRef<HTMLLabelElement, DateInputLabelProps>((props, ref) => {
  const dateInput = useDateInputContext()
  const mergedProps = mergeProps(dateInput.getLabelProps(), props)

  return <ark.label {...mergedProps} ref={ref} />
})

DateInputLabel.displayName = 'DateInputLabel'
