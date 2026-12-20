# FileUpload props

Check `FileUploadProps` in your installed `{{ui}}/file-upload` entry (index.tsx) for the complete local API.

- `dropzoneText` — `ReactNode` — Text inside the drop zone, before the browse button.
- `trigger` — `ReactNode` — What opens the file picker, after the drop zone text. An element, such as `<Button>` or your own component, renders as the trigger itself and keeps all of its own look; it receives the trigger's props and ref, so it must spread props onto one focusable element. Text renders as plain text in a native button. Defaults to the text "Browse files".
- `deleteLabel` — `string` — Accessible name of each remove button.
- `deleteIcon` — `ReactNode` — Remove button icon. Defaults to the Tabler `x` icon.
- `itemIcon` — `ReactNode` — Icon before each file name. Defaults to the Tabler `file` icon.

## Parts

- `parts.root` — accept, maxFiles, maxFileSize, onFileAccept, onFileReject, directory, disabled and name.
- `parts.dropzone` — Drop target props.
- `parts.trigger` — Trigger props, merged into the element given as `trigger`.
- `parts.itemGroup` — File list props.
- `parts.item` — Props shared by file rows.
- `parts.itemName` — Props shared by file names.
- `parts.itemSizeText` — Props shared by file sizes.
- `parts.itemDeleteTrigger` — Props shared by remove buttons.
- `parts.hiddenInput` — Native input; preserve for forms.
