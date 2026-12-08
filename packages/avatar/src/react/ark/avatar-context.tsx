'use client'

import type { ReactNode } from 'react'
import { type UseAvatarContext } from "./use-avatar-context.ts";
import { useAvatarContext } from "./use-avatar-context.ts";

export interface AvatarContextProps {
  children: (context: UseAvatarContext) => ReactNode
}

export const AvatarContext = (props: AvatarContextProps) => props.children(useAvatarContext())
