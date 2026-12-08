import { mimeTypesMap } from "./mime-types.ts";
import type { FileMimeType } from "./types.ts";

export function getFileMimeType(name: string): FileMimeType | null {
  const extension = name.split(".").pop()?.toLowerCase()
  return extension ? mimeTypesMap.get(extension) || null : null
}
