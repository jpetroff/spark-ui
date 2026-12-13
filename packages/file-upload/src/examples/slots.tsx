import { IconCloudUpload, IconTrash } from '@tabler/icons-react'
import { FileUpload } from '@/components/ui/file-upload'

export default function FileUploadSlots() {
  return (
    <FileUpload
      label="Attachments"
      dropzoneText={
        <>
          <IconCloudUpload aria-hidden="true" /> Drop PDFs here <small>(max 10 MB)</small>
        </>
      }
      triggerLabel={<strong>Select files</strong>}
      deleteIcon={<IconTrash />}
    />
  )
}
