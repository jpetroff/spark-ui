'use client'

import type { DrawerStack } from '../../common/zag/drawer/index.ts'
import { createContext, useContext } from 'react'

const DrawerStackStoreContext = createContext<DrawerStack | undefined>(undefined)

export const DrawerStackStoreProvider = DrawerStackStoreContext.Provider
export const useDrawerStackStore = () => useContext(DrawerStackStoreContext)
