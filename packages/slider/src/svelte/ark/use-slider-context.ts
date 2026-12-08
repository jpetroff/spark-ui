import { createContext } from "@spark/shared/svelte/ark/utils/create-context.ts";
import type { UseSliderReturn } from "./use-slider.svelte.ts";

export interface UseSliderContext extends UseSliderReturn {}
export const [SliderProvider, useSliderContext] = createContext<UseSliderContext>({
  name: 'SliderContext',
})
