# Progress / object

Use the assembled component.

```tsx
import { Progress } from '{{ui}}/progress'

export default function ProgressObject() {
  return (
    <Progress
      label="Storage used"
      type="circular"
      parts={{
        root: {
          value: 7.5,
          max: 10,
          formatOptions: { style: 'unit', unit: 'gigabyte', maximumFractionDigits: 1 },
        },
        circleRange: { className: 'storage-range' },
      }}
    />
  )
}
```
