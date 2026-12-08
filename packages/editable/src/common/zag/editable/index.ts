export type { FocusOutsideEvent, InteractOutsideEvent, PointerDownOutsideEvent } from "@spark/shared/common/zag/interact-outside/index.ts"
export { anatomy } from "./editable.anatomy.ts"
export { connect } from "./editable.connect.ts"
export { machine } from "./editable.machine.ts"
export * from "./editable.props.ts"
export type {
  EditableApi as Api,
  EditableMachine as Machine,
  EditableProps as Props,
  EditableService as Service,
  ActivationMode,
  ElementIds,
  IntlTranslations,
  SubmitMode,
  EditChangeDetails,
  ValueChangeDetails,
} from "./editable.types.ts"
