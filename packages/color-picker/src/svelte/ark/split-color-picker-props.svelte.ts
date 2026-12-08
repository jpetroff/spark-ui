import { createSplitProps } from "@spark/shared/svelte/ark/utils/create-split-props.ts";
import type { UseColorPickerProps } from "./use-color-picker.svelte.ts";

const splitFn = createSplitProps<UseColorPickerProps>()

export const splitColorPickerProps = <T extends UseColorPickerProps>(props: T) =>
  splitFn(props, [
    'closeOnSelect',
    'defaultOpen',
    'defaultValue',
    'defaultFormat',
    'disabled',
    'format',
    'id',
    'ids',
    'initialFocusEl',
    'invalid',
    'name',
    'onFocusOutside',
    'onFormatChange',
    'onInteractOutside',
    'onOpenChange',
    'onPointerDownOutside',
    'onValueChange',
    'onValueChangeEnd',
    'open',
    'openAutoFocus',
    'positioning',
    'readOnly',
    'required',
    'value',
    'inline',
  ])
