import { createSplitProps } from "@spark/shared/svelte/ark/utils/create-split-props.ts";
import type { UseClipboardProps } from "./use-clipboard.svelte.ts";

const splitFn = createSplitProps<UseClipboardProps>()

export const splitClipboardProps = <T extends UseClipboardProps>(props: T) =>
  splitFn(props, ['defaultValue', 'id', 'ids', 'onStatusChange', 'onValueChange', 'timeout', 'translations', 'value'])
