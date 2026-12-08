'use client'

import { mergeProps } from '@spark/shared/react/zag/index.ts'
import type { HiddenInputProps } from '../../common/zag/signature-pad/index.ts'
import { forwardRef } from 'react'
import type { Assign } from "@spark/shared/react/ark/types.ts";
import { createSplitProps } from "@spark/shared/react/ark/utils/create-split-props.ts";
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { useFieldContext } from "@spark/field/react/ark/use-field-context.ts";
import { useSignaturePadContext } from "./use-signature-pad-context.ts";

export interface SignaturePadHiddenInputBaseProps extends HiddenInputProps, PolymorphicProps {}
export interface SignaturePadHiddenInputProps extends Assign<HTMLProps<'input'>, SignaturePadHiddenInputBaseProps> {}

const splitHiddenInputProps = createSplitProps<HiddenInputProps>()

export const SignaturePadHiddenInput = forwardRef<HTMLInputElement, SignaturePadHiddenInputProps>((props, ref) => {
  const [hiddenInputProps, localProps] = splitHiddenInputProps(props, ['value'])
  const signaturePad = useSignaturePadContext()
  const mergedProps = mergeProps(signaturePad.getHiddenInputProps(hiddenInputProps), localProps)
  const field = useFieldContext()

  return <ark.input aria-describedby={field?.ariaDescribedby} {...mergedProps} ref={ref} />
})

SignaturePadHiddenInput.displayName = 'SignaturePadHiddenInput'
