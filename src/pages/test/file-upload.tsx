import { useEffect, useState } from 'react'
import { FileUpload } from '@spark/file-upload/react.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'
import { Field } from '@spark/field/react.tsx'

const width = '22rem'

function files() {
  return [
    new File(['quarterly numbers'], 'report.csv', { type: 'text/csv' }),
    new File(['# Notes'], 'meeting-notes-for-the-design-systems-working-group.md', {
      type: 'text/markdown',
    }),
  ]
}

/** Files exist only in the browser, so the filled variant adds them after mount. */
function WithFiles() {
  const [acceptedFiles, setAcceptedFiles] = useState<File[]>([])
  useEffect(() => setAcceptedFiles(files()), [])
  return (
    <Field label="Attachments">
      <FileUpload
        parts={{
          root: {
            maxFiles: 3,
            acceptedFiles,
            onFileChange: (details) => setAcceptedFiles(details.acceptedFiles),
          },
        }}
      />
    </Field>
  )
}

export default function FileUploadTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="empty" width={width}>
              <Field label="Attachments">
                <FileUpload parts={{ root: { maxFiles: 3 } }} />
              </Field>
            </Case>
            <Case name="with-files" width={width}>
              <WithFiles />
            </Case>
            <Case name="images-only" width={width}>
              <Field label="Photos">
                <FileUpload
                  dropzoneText="Drop images here or"
                  triggerLabel="Choose images"
                  parts={{ root: { accept: 'image/*', maxFiles: 5 } }}
                />
              </Field>
            </Case>
            <Case name="invalid" width={width}>
              <Field label="Attachments">
                <FileUpload parts={{ root: { invalid: true } }} />
              </Field>
            </Case>
            <Case name="disabled" width={width}>
              <Field label="Attachments">
                <FileUpload parts={{ root: { disabled: true } }} />
              </Field>
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
