# Lucasndrn: photography portfolio

Live: https://lucasndrr.github.io/Portfolio

Everything runs from a few plain files. No build step: change a file on GitHub and the site updates about a minute later (GitHub restarts publishing on every save, so changes appear a minute after your *last* save).

## Files

| File / folder | What it is |
|---|---|
| `index.html` | The whole website. All settings are in the `CONFIG` block at the top of its script (a map of the file is just above it). |
| `add-….html` | Your **helper page** (long private-looking name, not linked anywhere). Upload, edit, move, delete photos, see traffic. |
| `HANDBOOK.md` | How to run the site on your own: photos, settings, going back, backup, moving. |
| `engine/`, `lands.json` | The tool that makes depth maps in the helper page, and the outlines of all countries. |
| `globe/` | Where there is land (for the dots) and the map with coasts, borders and names, for the globe when you zoom in. |
| `depth/`, `world/`, `crown/all/` | A depth map, what the Depth window needs, and a small copy for every photo. The helper page makes them. |
| `404.html` | "Out of focus" page shown for wrong links. |
| `sw.js` | Lets the site open without internet (shows the "You're offline" darkroom). Always loads fresh online. |
| `photos/` | All photos (see below). |
| `photos/info.txt` | Titles, locations, dates, tags… one line per photo. |
| `photos/added.json` | Upload dates (newest first in the helper page). Kept up to date by the helper page. |
| `photos/logos/` | Logos you add to photos from the helper page. |
| `fonts/` | Asul (titles) and DM Sans (small text), both free (OFL). |
| `logo-ln.png`, `emblem.png`, `grain.png`, icons | Logo, menu emblem, film grain texture, site icons. |

## Photos

| Folder | What it does |
|---|---|
| `photos/<Collection>/` | A section on the home page (Concert, Landscape, Daily life, Events…). |
| `photos/<Collection>/<Event>/` | An event tile inside the section. Put a white transparent `logo.png` in it for the tile. A year in the name (`Les Ardentes 2026`) sorts events. |
| `photos/hero/` | Header photos, one picked at random. Add `<name>-cutout.png` next to `<name>.jpg` for the depth effect. |

- **Placeholders** (`placeholder.jpg`) disappear by themselves as soon as a folder has a real photo.
- File names are kept as you upload them; the title shown on the site comes from `info.txt`.

## Helper page (easiest way)

Open the `add-….html` page, paste your GitHub key once at the bottom (Fine-grained token, Portfolio only, Contents: Read and write).

- **Add photos**: pick a folder, choose photos, fill title / place / date / tags / logo once for all of them, Upload.
- **Folders**: tap to open/close, newest uploads first, orange count = photos still to fill in. **Search** finds title, place, tag, date or file.
- Per photo: **Move to**, **Also show in** (shows the photo in a second folder too), **Logo** (upload or reuse; shown next to the photo info), **Delete photo**.
- **Save to GitHub** saves `info.txt`. Always reload the page before saving if you changed things elsewhere; it refuses to save from an outdated page.
- **Traffic** box appears at the top once visit stats are on.

## info.txt by hand

`Concert/IMG_2911.jpg | Title | Location | date: 14 Nov 2025 | tags: live, crowd | camera: … | lens: … | also: Concert/Les Ardentes 2023 | logo: logos/name.png | Description`

Everything after the location is optional and in any order.

## Settings worth knowing (`CONFIG` in index.html)

- Colours: `accent`, `subColors` (one per section), `darkPhotoLimit` (when photo view turns white).
- Home: `intro`, `introLink`, `introLinkHref`, banner texts and speeds, photo strip (`carouselCount`, `carouselSpeed`, `carouselScrollBoost`).
- Section icons in the colour transition: `sectionIcons`.
- **Visit stats**: `goatcounter: ""`. Put your GoatCounter code there to start counting (no cookies, the site only sends a tiny "page viewed" message). Empty it to stop. Bio link that marks Instagram visits: `https://lucasndrr.github.io/Portfolio/?utm_source=instagram`
- `protectPhotos`, `customCursor`, `showCaptions`, `roundedCorners`.

## Screens you rarely see

- **Intro**: colour wash + name, once per visit (comes back when the tab is closed and reopened).
- **Back in a moment**: if the photo list can't load. Tap to take "prints" of your photos, floating toys that follow tilt and run from your finger. Retries by itself.
- **You're offline**: darkroom signal hunt; finale when the connection is back.
- **404 "Out of focus"**: find the focus point to sharpen the 404.

## Credits

Icons: Bold and Saucy by Kostas Ladauskas (CC BY 4.0), credited in the footer. Fonts: Asul and DM Sans (SIL Open Font License).
