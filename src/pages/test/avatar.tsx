import { Avatar } from '@spark/avatar/react.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'

const portrait =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#6b5b95"/><circle cx="32" cy="26" r="12" fill="#f3e9dc"/><rect x="14" y="42" width="36" height="22" rx="11" fill="#f3e9dc"/></svg>',
  )

export default function AvatarTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="initials">
              <Avatar name="Ada Lovelace" />
            </Case>
            <Case name="single-name">
              <Avatar name="Grace" />
            </Case>
            <Case name="image">
              <Avatar name="Alan Turing" src={portrait} />
            </Case>
            <Case name="broken-image">
              <Avatar name="Ada Lovelace" src="/missing-avatar.png" />
            </Case>
            <Case name="custom-fallback">
              <Avatar name="Support team" fallback="?" />
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
