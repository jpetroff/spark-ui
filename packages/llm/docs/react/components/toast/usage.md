# Toast usage

Keep the store stable across renders. Use toaster.create({ title: "Saved" }) from an action. Pass a region label through parts.toaster. Keep actionable errors near their source.

Check `ToastProps` in your installed `{{ui}}/toast` entry (index.tsx) for the complete local API.

For the interaction pattern, responsibilities and verification, see `guide pattern-toast`.
