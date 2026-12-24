import { TreeView } from '@spark/tree-view/react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'

const nodes = [
  {
    id: 'src',
    name: 'src',
    children: [
      { id: 'app', name: 'app.tsx' },
      { id: 'styles', name: 'styles.css' },
      { id: 'components', name: 'components', children: [{ id: 'button', name: 'button.tsx' }] },
    ],
  },
  { id: 'readme', name: 'README.md' },
]
const width = '18rem'

export default function TreeViewTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="collapsed" width={width}>
              <TreeView label="Project files" nodes={nodes} />
            </Case>
            <Case name="expanded" width={width}>
              <TreeView
                label="Project files"
                nodes={nodes}
                parts={{ root: { defaultExpandedValue: ['src', 'components'] } }}
              />
            </Case>
            <Case name="selected" width={width}>
              <TreeView
                label="Project files"
                nodes={nodes}
                parts={{ root: { defaultExpandedValue: ['src'], defaultSelectedValue: ['app'] } }}
              />
            </Case>
            <Case name="multiple-selection" width={width}>
              <TreeView
                label="Project files"
                nodes={nodes}
                parts={{
                  root: {
                    selectionMode: 'multiple',
                    defaultExpandedValue: ['src'],
                    defaultSelectedValue: ['app', 'styles'],
                  },
                }}
              />
            </Case>
            <Case name="icons" width={width}>
              <TreeView
                label="Project files"
                nodes={nodes}
                nodeIcon={(_node, { branch, expanded }) =>
                  branch ? (expanded ? icons.folderOpen : icons.folder) : icons.file
                }
                parts={{ root: { defaultExpandedValue: ['src', 'components'] } }}
              />
            </Case>
            <Case name="custom-indicator" width={width}>
              <TreeView
                label="Project files"
                nodes={nodes}
                branchIndicator={icons.caret}
                parts={{ root: { defaultExpandedValue: ['src'] } }}
              />
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
