import { IconCloudUpload, IconTrash } from '@tabler/icons-react'
import { Button } from '@/components/ui/button'
import { FileUpload } from '@/components/ui/file-upload'
import { Field } from '@/components/ui/field'

/** The trigger is any element you pass; it keeps its own look and opens the file picker. */
export default function FileUploadSlots() {
  return (
    <Field label="Attachments">
      <FileUpload
        dropzoneText={
          <>
            <IconCloudUpload aria-hidden="true" /> Drop PDFs here <small>(max 10 MB)</small>
          </>
        }
        trigger={<Button variant="outline">Select files</Button>}
        deleteIcon={<IconTrash />}
      />
    </Field>
  )
}
