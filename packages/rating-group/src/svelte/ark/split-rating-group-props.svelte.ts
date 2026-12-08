import { createSplitProps } from "@spark/shared/svelte/ark/utils/create-split-props.ts";
import type { UseRatingGroupProps } from "./use-rating-group.svelte.ts";

const splitFn = createSplitProps<UseRatingGroupProps>()

export const splitRatingGroupProps = <T extends UseRatingGroupProps>(props: T) =>
  splitFn(props, [
    'allowHalf',
    'autoFocus',
    'count',
    'defaultValue',
    'disabled',
    'form',
    'id',
    'ids',
    'name',
    'onHoverChange',
    'onValueChange',
    'readOnly',
    'required',
    'translations',
    'value',
  ])
