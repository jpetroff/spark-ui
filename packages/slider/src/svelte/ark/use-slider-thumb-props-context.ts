import type { Accessor } from "@spark/shared/svelte/ark/types.ts";
import { createContext } from "@spark/shared/svelte/ark/utils/create-context.ts";
import type { ThumbProps } from '../../common/zag/slider/index.ts'

export const [SliderThumbPropsProvider, useSliderThumbPropsContext] = createContext<Accessor<ThumbProps>>({
  name: 'SliderThumbPropsContext',
})
