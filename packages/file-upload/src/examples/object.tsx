import { FileUpload } from '@/components/ui/file-upload'
import { Field } from '@/components/ui/field'

/** Text alone is a plain-text trigger that reads as part of the drop zone sentence. */
export default function FileUploadObject() {
  return (
    <Field label="Résumé">
      <FileUpload
        dropzoneText="Drop a PDF or"
        trigger="browse"
        deleteLabel="Remove résumé"
        parts={{
          root: {
            accept: 'application/pdf',
            maxFiles: 1,
            maxFileSize: 5_000_000,
            onFileAccept: ({ files }) => console.log(files),
          },
          hiddenInput: { name: 'resume' },
        }}
      />
    </Field>
  )
}
