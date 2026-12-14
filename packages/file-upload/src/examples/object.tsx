import { FileUpload } from '@/components/ui/file-upload'
import { Field } from '@/components/ui/field'

export default function FileUploadObject() {
  return (
    <Field label="Résumé">
      <FileUpload
        dropzoneText="Drop a PDF or"
        triggerLabel="browse"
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
