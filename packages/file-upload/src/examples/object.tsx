import { FileUpload } from '@/components/ui/file-upload'

export default function FileUploadObject() {
  return (
    <FileUpload
      label="Résumé"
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
  )
}
