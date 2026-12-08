import { createProps } from "@spark/shared/common/zag/types/index.ts";
import { createSplitProps } from "@spark/shared/common/zag/utils/index.ts";
import type { ItemProps } from "./file-upload.types.ts";
import type { FileUploadProps } from "./file-upload.types.ts";

export const props = createProps<FileUploadProps>()([
  "accept",
  "acceptedFiles",
  "allowDrop",
  "capture",
  "defaultAcceptedFiles",
  "dir",
  "directory",
  "disabled",
  "getRootNode",
  "id",
  "ids",
  "invalid",
  "locale",
  "maxFiles",
  "maxFileSize",
  "minFileSize",
  "name",
  "onFileAccept",
  "onFileChange",
  "onFileReject",
  "preventDocumentDrop",
  "readOnly",
  "required",
  "transformFiles",
  "translations",
  "validate",
])
export const splitProps = createSplitProps<Partial<FileUploadProps>>(props)

export const itemProps = createProps<ItemProps>()(["file", "type"])
export const splitItemProps = createSplitProps<ItemProps>(itemProps)
