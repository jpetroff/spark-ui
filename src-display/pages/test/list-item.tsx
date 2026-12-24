import { ListItem } from '@spark/list-item/react.tsx'
import { icons } from '@/icons-tabler.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'

const width = '18rem'

export default function ListItemTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="label" width={width}>
              <ListItem label="Open file" />
            </Case>
            <Case name="icon" width={width}>
              <ListItem icon={icons.file} label="Open file" />
            </Case>
            <Case name="both-icons" width={width}>
              <ListItem icon={icons.folder} label="Projects" endIcon={icons.branch} />
            </Case>
            <Case name="description" width={width}>
              <ListItem icon={icons.mail} label="Inbox" description="12 unread messages" />
            </Case>
            <Case name="shortcut" width={width}>
              <ListItem icon={icons.copy} label="Copy" shortcut="⌘C" endIcon={icons.arrow} />
            </Case>
            <Case name="truncated" width={width}>
              <ListItem
                icon={icons.file}
                label="Quarterly planning notes for the design systems working group"
                description="Shared by the whole organization, last edited yesterday afternoon"
                shortcut="⌘O"
              />
            </Case>
            <Case name="checkbox-unchecked" width={width}>
              <ListItem checkbox checked={false} label="Unchecked" />
            </Case>
            <Case name="checkbox-checked" width={width}>
              <ListItem checkbox checked icon={icons.star} label="Checked" />
            </Case>
            <Case name="checkbox-indeterminate" width={width}>
              <ListItem checkbox checked="indeterminate" label="Indeterminate" />
            </Case>
            <Case name="checkbox-description" width={width}>
              <ListItem
                checkbox
                checked
                icon={icons.bell}
                label="Notifications"
                description="Email and push"
              />
            </Case>
            <Case name="disabled" width={width}>
              <ListItem
                icon={icons.trash}
                label="Delete"
                description="You do not have permission"
                shortcut="⌫"
                parts={{ root: { 'aria-disabled': 'true' } }}
              />
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
