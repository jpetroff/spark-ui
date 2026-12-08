'use client'

import { mergeProps } from '@spark/shared/react/zag/index.ts'
import { forwardRef } from 'react'
import { type HTMLProps } from "@spark/shared/react/ark/components/factory.ts";
import { type PolymorphicProps } from "@spark/shared/react/ark/components/factory.ts";
import { ark } from "@spark/shared/react/ark/components/factory.ts";
import { usePasswordInputContext } from "./use-password-input-context.ts";

export interface PasswordInputControlBaseProps extends PolymorphicProps {}
export interface PasswordInputControlProps extends HTMLProps<'div'>, PasswordInputControlBaseProps {}

export const PasswordInputControl = forwardRef<HTMLDivElement, PasswordInputControlProps>((props, ref) => {
  const passwordInput = usePasswordInputContext()
  const mergedProps = mergeProps(passwordInput.getControlProps(), props)

  return <ark.div {...mergedProps} ref={ref} />
})

PasswordInputControl.displayName = 'PasswordInputControl'
