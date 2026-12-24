import { JsonTreeView } from '@spark/json-tree-view/react.tsx'
import { jsonPathToValue } from '@spark/shared/common/zag/json-tree-utils/index.ts'
import { Case, Densities, TestPage } from '../test-page.tsx'

const data = {
  name: 'Spark UI',
  version: 1,
  ratio: 0.75,
  enabled: true,
  released: new Date('2026-01-15T12:00:00Z'),
  frameworks: ['React', 'Svelte'],
  theme: { mode: 'dark', accent: null, density: undefined },
  tags: new Set(['design', 'react']),
  owners: new Map([['lead', 'Ada']]),
  pattern: /spark-\w+/g,
}
const width = '24rem'

export default function JsonTreeViewTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="collapsed" width={width}>
              <JsonTreeView label="Project configuration" data={data} />
            </Case>
            <Case name="expanded" width={width}>
              <JsonTreeView
                label="Project configuration"
                data={data}
                parts={{
                  root: {
                    defaultExpandedDepth: 3,
                    defaultSelectedValue: [jsonPathToValue('$.theme.mode')],
                  },
                }}
              />
            </Case>
            <Case name="without-selection" width={width}>
              <JsonTreeView
                label="Project configuration"
                data={data}
                parts={{ root: { defaultExpandedDepth: 1, selectedValue: [] } }}
              />
            </Case>
            <Case name="unquoted-short-preview" width={width}>
              <JsonTreeView
                label="Project configuration"
                data={data}
                parts={{ root: { quotesOnKeys: false, maxPreviewItems: 2 } }}
              />
            </Case>
            <Case name="array" width={width}>
              <JsonTreeView
                label="Releases"
                data={[1, 'two', { three: 3 }, [4]]}
                parts={{ root: { defaultExpandedDepth: 2 } }}
              />
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
