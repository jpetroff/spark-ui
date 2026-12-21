# ListItem usage

Use description for a second line. Let Menu or Select own selection, focus and activation. Set checked explicitly only for a static checkbox display.

For a custom list, place `<ListItem variant="header" label="Favorites" />` above the rows and `<ListItem.Divider />` between sections. In an interactive list, keep headers and dividers out of the selectable collection. The assembled Menu, Select, Combobox and Listbox accept `group` and `dividerBefore` on each item.

Check `ListItemProps` in your installed `{{ui}}/list-item` entry (index.tsx) for the complete local API.

For the interaction pattern, responsibilities and verification, see `guide pattern-list-item`.
