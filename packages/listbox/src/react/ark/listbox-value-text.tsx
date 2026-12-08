'use client'

import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { forwardRef } from 'react'
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { useListboxContext } from "./use-listbox-context.ts";

export interface ListboxValueTextBaseProps extends PolymorphicProps {
  /**
   * Text to display when no value is listboxed.
   */
  placeholder?: string | undefined
}
export interface ListboxValueTextProps extends HTMLProps<'span'>, ListboxValueTextBaseProps {}

export const ListboxValueText = forwardRef<HTMLSpanElement, ListboxValueTextProps>((props, ref) => {
  const { children, placeholder, ...localprops } = props
  const listbox = useListboxContext()
  const mergedProps = mergeProps(listbox.getValueTextProps(), localprops)

  return (
    <ark.span {...mergedProps} ref={ref}>
      {children || listbox.valueAsString || placeholder}
    </ark.span>
  )
})

ListboxValueText.displayName = 'ListboxValueText'
