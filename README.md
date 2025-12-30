# Google Docs Style Resizer (Apps Script)

Adds a custom **Google Docs UI menu + sidebar** that lets you resize:
- **Title**
- **Subtitle**
- **Heading 1–6**
- **Normal text**

…and applies the chosen font sizes across the whole document (including **tables** and **lists**).

## What you get

- **Extensions → Style Resizer → Open Style Resizer**
- Sidebar controls for each paragraph style
- Optional checkbox to include **Header & Footer**
- Quick menu action: **Normal text = 12**

## Install (copy/paste into a Doc)

1. Open your Google Doc
2. Go to **Extensions → Apps Script**
3. Create these files:
   - `Code.gs` (paste the contents from this repo)
   - `Sidebar.html` (paste the contents from this repo)
4. Save
5. Reload the Google Doc (or run `onOpen()` once in the script editor)
6. In your Doc: **Extensions → Style Resizer → Open Style Resizer**

## How it works

The script walks through the document body (and optionally header/footer) and:
- Detects the paragraph heading type (Normal / Title / Heading 1–6, etc.)
- Applies the corresponding font size to that paragraph’s text
- Also processes:
  - **List items** (defaults to Normal size if not otherwise specified)
  - **Tables** (walks each cell)

## Notes

- Google Docs uses numeric “font sizes” (often referred to as points). Setting **12** gives the standard body text feel.
- This tool changes **text size**, not line spacing or paragraph spacing.

## Customize

Want to also enforce things like:
- Font family (e.g., Arial everywhere)
- Line spacing
- Spacing before/after
- Heading colors

…extend the sidebar UI and apply additional formatting in `resizeParagraph_()`.

## License

MIT — use freely in your own projects.
