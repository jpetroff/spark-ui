'use client'

import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { forwardRef } from 'react'
import type { Assign } from "@spark/shared/react/ark/types.ts";
import { createSplitProps } from "@spark/shared/react/ark/utils/create-split-props.ts";
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { type UsePinInputProps } from "./use-pin-input.ts";
import { usePinInput } from "./use-pin-input.ts";
import { PinInputProvider } from "./use-pin-input-context.ts";

export interface PinInputRootBaseProps extends UsePinInputProps, PolymorphicProps {}
export interface PinInputRootProps extends Assign<HTMLProps<'div'>, PinInputRootBaseProps> {}

const splitRootProps = createSplitProps<UsePinInputProps>()

export const PinInputRoot = forwardRef<HTMLDivElement, PinInputRootProps>((props, ref) => {
  const [usePinInputProps, localProps] = splitRootProps(props, [
    'autoFocus',
    'autoSubmit',
    'blurOnComplete',
    'count',
    'defaultValue',
    'disabled',
    'form',
    'id',
    'ids',
    'invalid',
    'mask',
    'name',
    'onValueChange',
    'onValueComplete',
    'onValueInvalid',
    'otp',
    'pattern',
    'placeholder',
    'readOnly',
    'required',
    'sanitizeValue',
    'selectOnFocus',
    'translations',
    'type',
    'value',
  ])
  const pinInput = usePinInput(usePinInputProps)
  const mergedProps = mergeProps(pinInput.getRootProps(), localProps)

  return (
    <PinInputProvider value={pinInput}>
      <ark.div {...mergedProps} ref={ref} />
    </PinInputProvider>
  )
})

PinInputRoot.displayName = 'PinInputRoot'
