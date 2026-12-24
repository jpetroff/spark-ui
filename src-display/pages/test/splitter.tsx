import { Splitter } from '@spark/splitter/react.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'

const two = [
  { id: 'files', content: 'Files', size: 30, minSize: 15 },
  { id: 'editor', content: 'Editor', size: 70, minSize: 30 },
]
const three = [
  { id: 'files', content: 'Files', size: 25 },
  { id: 'editor', content: 'Editor', size: 50 },
  { id: 'preview', content: 'Preview', size: 25 },
]
const vertical = [
  { id: 'code', content: 'Code', size: 60 },
  { id: 'terminal', content: 'Terminal', size: 40 },
]
const width = '28rem'
const height = { style: { blockSize: '14rem' } }

export default function SplitterTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="horizontal" width={width}>
              <Splitter panels={two} parts={{ root: height }} />
            </Case>
            <Case name="three-panels" width={width}>
              <Splitter panels={three} parts={{ root: height }} />
            </Case>
            <Case name="vertical" width={width}>
              <Splitter
                panels={vertical}
                parts={{ root: { orientation: 'vertical', ...height } }}
              />
            </Case>
            <Case name="vertical-three-panels" width={width}>
              <Splitter panels={three} parts={{ root: { orientation: 'vertical', ...height } }} />
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
