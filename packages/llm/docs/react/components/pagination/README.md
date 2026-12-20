# Pagination

Navigate pages of results. Keep page, page size and total count in sync with the data query.

```tsx
import { Pagination } from '{{ui}}/pagination'

;<Pagination label="Orders" parts={{ root: { count: 87, pageSize: 20 } }} />
```

The wrapper supplies page items and previous and next actions.

Registry item: `pagination-react`. See `guide installation` if missing.
