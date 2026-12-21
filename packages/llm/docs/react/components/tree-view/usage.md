# TreeView usage

Set parts.root.defaultExpandedValue to branch IDs. Track selectedValue separately through onSelectionChange. Keep node IDs unique when the hierarchy changes.

For a shared menu, wrap the tree in `Menu.Root`. Render a `Menu.Trigger` with `value={node.id}` in `nodeActions(node, state)` and place the popup after the tree. Give each trigger a name that includes the node name and use `tabIndex={state.focused ? 0 : -1}` so Tab reaches the current row’s menu. Opening it keeps that row highlighted without selecting the node or toggling the branch.

Check `TreeViewProps` in your installed `{{ui}}/tree-view` entry (index.tsx) for the complete local API.

For the interaction pattern, responsibilities and verification, see `guide pattern-tree-view`.
