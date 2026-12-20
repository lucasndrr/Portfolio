# Lucasndrn: photography portfolio

Live: https://lucasndrr.github.io/Portfolio  (everything is one file, `index.html`; options are in the `CONFIG` block at the top of its script)

## Adding photos
Use the **Add photos** box at the top of the helper page (pick a folder, choose photos, Upload), or drop files into `photos/` on GitHub. No code changes needed.

| Folder | What it does |
|---|---|
| `photos/<Collection>/` | A collection (row on the home page), e.g. `Concert`, `Landscape`, `Daily life`, `Events` |
| `photos/<Collection>/<Event>/` | An event tile inside the collection. Put a `logo.png` (white, transparent) in it for the tile. A year in the name (`Les Ardentes 2026`) sorts events by year; a prefix like `01-` sets order and is hidden |
| `photos/hero/` | Header photos, one picked at random on every load. Add `<name>-cutout.png` next to `<name>.jpg` for the depth effect |
| `photos/info.txt` | Titles, locations, dates, tags (see below) |

Delete `placeholder.jpg` in a folder once it has real photos.

## Titles and locations
Easiest: open the helper page (its file name starts with `add-`, find it in the repo), fill in the fields, then Save (or Copy and paste into `photos/info.txt`).
Manually, one line per photo in `photos/info.txt`:

`Concert/IMG_2911.jpg | Title | Location | date: 14 Nov 2025 | tags: live, crowd | Description`

To show a photo in a second place too (it stays in its own folder), add `also: Concert/Les Ardentes 2023` (or `also: Concert` for the main collection page). In the helper page this is the **Also show in** menu under each photo.

## Colours, text, order
In `CONFIG`: `subColors` (accent per collection), `descriptions`, `order`, `eventOrder`, `bannerSpeed`, `hoverGrey`, `protectPhotos`, and so on.

## Files
`add-….html` (helper page for photo info, with a private-looking name), `fonts/` (Asul and DM Sans, both OFL), `logo-ln.png` (header logo), `icon-192.png` / `favicon*` / `apple-touch-icon.png` (site icons), `emblem.png` (shape shown at the bottom of the mobile menu).
