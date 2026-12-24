import { DownloadTrigger } from '@spark/download-trigger/react.tsx'
import { Case, TestPage } from '../test-page.tsx'

const csv = 'name,role\nAda,Engineer\nGrace,Admiral\n'

export default function DownloadTriggerTest() {
  return (
    <TestPage>
      <Case name="native">
        <DownloadTrigger data={csv} fileName="team.csv" mimeType="text/csv">
          Download CSV
        </DownloadTrigger>
      </Case>
      {(['default', 'secondary', 'outline', 'ghost'] as const).map((variant) => (
        <Case key={variant} name={`button-${variant}`}>
          <DownloadTrigger
            data={csv}
            fileName="team.csv"
            mimeType="text/csv"
            className={`spark-button spark-button-${variant}`}
            data-combo="block"
          >
            Download CSV
          </DownloadTrigger>
        </Case>
      ))}
    </TestPage>
  )
}
