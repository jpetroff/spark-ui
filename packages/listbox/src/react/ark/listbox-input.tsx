'use client'

import type { InputProps } from '../../common/zag/listbox/index.ts'
import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { forwardRef } from 'react'
import { createSplitProps } from "@spark/shared/react/ark/utils/create-split-props.ts";
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { useListboxContext } from "./use-listbox-context.ts";

export interface ListboxInputBaseProps extends InputProps, PolymorphicProps {}
export interface ListboxInputProps extends HTMLProps<'input'>, ListboxInputBaseProps {}

const splitInputProps = createSplitProps<InputProps>()

export const ListboxInput = forwardRef<HTMLInputElement, ListboxInputProps>((props, ref) => {
  const [inputProps, localProps] = splitInputProps(props, ['autoHighlight', 'keyboardPriority'])
  const listbox = useListboxContext()
  const mergedProps = mergeProps(listbox.getInputProps(inputProps), localProps)

  return <ark.input {...mergedProps} ref={ref} />
})

ListboxInput.displayName = 'ListboxInput'
