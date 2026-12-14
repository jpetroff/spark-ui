'use client'

import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { forwardRef } from 'react'
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { useFieldContext } from "@spark/field/react/ark/use-field-context.ts";
import { useListboxContext } from "./use-listbox-context.ts";

export interface ListboxContentBaseProps extends PolymorphicProps {}
export interface ListboxContentProps extends HTMLProps<'div'>, ListboxContentBaseProps {}

export const ListboxContent = forwardRef<HTMLDivElement, ListboxContentProps>((props, ref) => {
  const listbox = useListboxContext()
  // spark: field binding. A surrounding Field's helper and error text describe this part.
  const field = useFieldContext()
  const mergedProps = mergeProps({ 'aria-describedby': field?.ariaDescribedby }, listbox.getContentProps(), props)

  return <ark.div {...mergedProps} ref={ref} />
})

ListboxContent.displayName = 'ListboxContent'
