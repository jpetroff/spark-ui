# Landing page and docs

The public site, built with Svelte and Tailwind. `App.svelte` is the landing page and `docs/` is the documentation served at `/docs`. Run `pnpm dev` and open http://localhost:5173/docs.

## Docs navigation

[docs/content/index.json](docs/content/index.json) sets the order and labels of pages and sidebar sections. Its keys are file and folder names, and its values are labels:

```json
{
  "pages": { "index.md": "Introduction" },
  "sections": {
    "guides": {
      "label": "Guides",
      "pages": { "themes.md": "Themes" }
    }
  }
}
```

- `sections` lists the folders in `docs/content/`, in sidebar order.
- `pages` at the top level lists the files outside any folder. Only the home page, `index.md`, is linked from the sidebar. The others, such as `writing.md`, open at their address.
- Labels appear in the sidebar and the browser tab. They don't affect the address: `content/guides/themes.md` is always served at `/docs/guides/themes`.

### Updating the index

`pnpm docs:index` matches the index to the folder. `pnpm dev` and `pnpm build` run it first; while the dev server is running, run it yourself after adding a file.

- Files and folders already in the index keep their place and label.
- New ones go to the end with a label made from the filename: `getting-started.md` becomes `Getting started`, and in `components/`, `date-picker.md` becomes `DatePicker`. A leading number, as in `01 colors.md`, is left out.
- Deleted ones are removed.

A renamed file counts as a new one. To keep its place and label, rename its key in the index before you run the script.

### Common changes

| To do this                   | Change this                                                                     |
| ---------------------------- | ------------------------------------------------------------------------------- |
| Add a page                   | Add an `.md` file to a section's folder and run `pnpm docs:index`               |
| Add a section                | Create a folder with an `.md` file in `docs/content/` and run `pnpm docs:index` |
| Rename a page or section     | Edit its label in `index.json`                                                  |
| Reorder pages or sections    | Reorder their entries in `index.json`                                           |
| Change the address of a page | Rename its file and its key in `index.json`, then update links to it            |

An empty file shows its label and "This page hasn't been written yet."

## Writing pages

Start each page with a `#` heading. For the elements a page can use, see [docs/content/writing.md](docs/content/writing.md), or open `/docs/writing` to see them rendered.
