import { createContext } from "@spark/shared/svelte/ark/utils/create-context.ts";
import type { UseAngleSliderReturn } from "./use-angle-slider.svelte.ts";

export interface UseAngleSliderContext extends UseAngleSliderReturn {}

export const [AngleSliderProvider, useAngleSliderContext] = createContext<UseAngleSliderContext>({
  name: 'AngleSliderContext',
})
