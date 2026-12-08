'use client'

import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { forwardRef } from 'react'
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import type { UsePasswordInputReturn } from "./use-password-input.ts";
import { PasswordInputProvider } from "./use-password-input-context.ts";

interface RootProviderProps {
  value: UsePasswordInputReturn
}

export interface PasswordInputRootProviderBaseProps extends RootProviderProps, PolymorphicProps {}
export interface PasswordInputRootProviderProps extends HTMLProps<'div'>, PasswordInputRootProviderBaseProps {}

export const PasswordInputRootProvider = forwardRef<HTMLDivElement, PasswordInputRootProviderProps>((props, ref) => {
  const { value: passwordInput, ...localProps } = props
  const mergedProps = mergeProps(passwordInput.getRootProps(), localProps)

  return (
    <PasswordInputProvider value={passwordInput}>
      <ark.div {...mergedProps} ref={ref} />
    </PasswordInputProvider>
  )
})

PasswordInputRootProvider.displayName = 'PasswordInputRootProvider'
