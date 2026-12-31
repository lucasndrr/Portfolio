# Handbook: running the site on your own

Everything on this site is a plain file in this repository. There is no server, no subscription and no program that has to keep running. Nothing here needs Claude: if the connection between Claude and GitHub is gone, the site stays online and everything below still works.

## What you need

1. Your GitHub account. Turn on two-factor authentication (GitHub, Settings, Password and authentication) and keep the recovery codes somewhere safe. Whoever has this account has the site.
2. The helper page (the `add-….html` file in this repository). Open it on the site, not on GitHub, and keep it as a bookmark.
3. A key for the helper page. You paste it at the bottom of that page once per device.

### When the key stops working

A key has an end date. When saving suddenly fails, make a new one:

1. GitHub, Settings, Developer settings, Fine-grained tokens, Generate new token.
2. Repository access: only `Portfolio`. Permissions: Contents, Read and write.
3. Copy it, paste it at the bottom of the helper page, press **Remember key**.

Never send the key to anyone and never put it in a file of the site. If it leaks, delete it on the same GitHub page; it stops working at once.

## Every day, on the helper page

| I want to | Where |
|---|---|
| add photos | **Add photos**: choose the folder, the photos, fill in title, place and date, Upload |
| change a title, place, date or tag | under the photo, then **Save to GitHub** |
| move or delete a photo | **Move to** and **Delete photo** under the photo |
| add a section on the home page | **Add a section** |
| add a festival or another folder inside a section, change its logo or its photos | **Folders inside a section** |
| change the look (header, footer, cursor, Dates, buttons…) | **Site settings**, then **Save settings** |

The site is updated about a minute after you save. If you still see the old one, reload the page with Shift held down, or close the tab on the phone and open it again.

Write places like this: `Hall - Town, Country`, for example `AFAS Dome - Antwerp, Belgium`. The globe, the Dates page and the festivals read it that way.

## New photos

Every photo needs a depth map and two small files in `world/` (for the Depth button: how far away everything is, and what lies behind people and things), small copies (so headers and pages open fast), its main colours (for the Colour button) the place of the face, and a list of numbers that says what is in the picture (for Search). The helper page makes all of that by itself, on your own phone or computer: after an upload, after you move a photo, and every time you open the page. So photos you put on GitHub yourself, and photos you replaced under the same name, are found too: just open the helper page once and leave it open until it says **All your photos are ready**. Your key has to be remembered on that device. Nothing is sent to anyone.

- The first time it loads tools of about 90 MB from the folder `engine/`. Use Wi-Fi. A computer is faster than a phone.
- If it was interrupted, open the helper page again, it goes on by itself. **Get new photos ready** shows what is still missing.
- New towns get their place on the globe in the same step. It asks OpenStreetMap where they are.
- Without this step a photo still works everywhere. Only the Depth button is hidden for it, and its colours are measured on the spot.
- The files in `world/` carry the first seven signs of the photo's git number as their name. So a photo that moves or gets another name keeps them, and a replaced photo gets new ones. Without them the Depth button still works, a bit less precise. **Depth button, the look** in Site settings goes back to the small, quiet movement.

## Lighter photos

Heavy photos (mostly PNG) are saved as a JPEG of quality 95, with all their pixels, full colour detail and their colour profile, when that saves a quarter or more. The photo view says "Compressed" in small. The panel **Space, and moving to another host** has the switch: **Put the full quality back** brings every full file back without a new upload, because the history of GitHub keeps them. `originals.json` remembers which file belongs to which. Never delete the repository or rewrite its history: the full files are only there and in your own archive.

## Search

The page **Search** looks at names, places, dates and tags first, then at what is in the picture. The model runs in the visitor's browser, from the folder `engine/`: the words and the photos are never sent anywhere. It understands English best. The first picture search loads about 30 MB. Switch it off in **Site settings**.

## Languages

The button next to Menu changes the language: English, French, Dutch, Spanish, Japanese, Chinese. All translations are in the file `lang.json`, one line per text: the English text first, then the five others.

New texts are translated by the helper page by itself: a new section, its description, the text about you, the line in the footer, a photo's description, a new town, and the titles of photos outside Concert and Events. Write them in English. It happens in your own browser, with the translator of Firefox from the folder `engine/translate`; the texts are not sent to a translation service. The first time it loads about 155 MB, so use Wi-Fi. Japanese and Chinese are the least precise. Correct any translation in the panel **Translations** of the helper page. The same panel has two buttons: one switches the languages off and on, the other removes the translator (150 MB) or puts it back. Artists and new titles in Concert and Events stay as you typed them, because they are mostly names; add one under `"titles"` in `lang.json` if you want it translated.

## Duplicate photos

In the helper page, **Duplicate photos** shows every photo that is on the site more than once, side by side. **Delete this one** removes it, **Keep both** hides the pair (on that device only).

## When something is broken

1. Reload the page with Shift held down first.
2. Helper page, **Go back to an earlier version**: choose the last moment the site still worked, press the button twice. Your photos and their titles stay as they are.
3. If the helper page itself is broken: on GitHub open the file, press **History**, open the version you want, copy its content and paste it over the current one.

If GitHub itself has a problem, the site can look empty for a while. It comes back by itself. See githubstatus.com.

## Backup

Helper page, **Download everything (backup)**. It gives you one zip with the whole site and all photos. Do it a few times a year and before large changes, and keep it outside GitHub. Your original photos should also live somewhere else: this site is not an archive.

## Moving the site somewhere else

Open the panel **Space, and moving to another host** on the helper page and press **Prepare the move**. It saves the list of your files (`files.json`) next to the site and then shows every step, for Cloudflare or any other host. The old address keeps working until you switch it off.

The site first asks GitHub for the list of photos (`githubUser`, `repo` and `branch` at the top of `CONFIG` in `index.html`). Keep this repository: the helper saves there. If GitHub does not answer, the site uses `files.json`. GitHub allows 1 GB for the published site; the same panel shows how much is used.

If you rename the repository or your GitHub name, change the same three lines, and the address of the site changes too.

## Asking someone else, or another AI, for help

Give them this text:

> This is a photography portfolio on GitHub Pages without a build step. The whole site is one file, `index.html` (HTML, CSS and plain JavaScript). All options are in the `CONFIG` object at the top of the script, each with an explanation next to it. `add-….html` is the owner's helper page; it saves through the GitHub API with a key that lives only in the owner's browser. Photos are in `photos/`, their titles in `photos/info.txt`. For every photo there is a depth map in `depth/` and small copies in `crown/all/` and `web/` with the same name, its numbers for Search in `engine/search.json`, and a line in `HEAD_ALL` in `index.html` (main colour, focus point x and y, colour list, the first seven signs of the photo's git number). Read `HANDBOOK.md` and `README.md` first. Never ask for the key, never commit it, and never rewrite the history.

Ask for one change at a time, and look at the site after each one. You can always go back.

## Made with the work of others

| What | From | Licence |
|---|---|---|
| Depth model (`engine/depth.onnx`) | Depth Anything V2, small | Apache 2.0 |
| The files in `world/` of the photos up to December 2026 | made with Depth Anything V2, large, and LaMa | CC BY-NC 4.0 (not for commercial use), Apache 2.0 |
| What paints in what lies behind people (`engine/fill.onnx`) | MI-GAN, Picsart | MIT |
| Where there is land, for the globe (`globe/land.webp`) | made from GLOBE by NOAA, through the package global-land-mask | public data, MIT |
| The map on the globe: coasts, borders and names (`globe/map.json`) | made from Natural Earth, through the package world-atlas | public domain, ISC |
| ONNX Runtime Web (`engine/ort…`) | Microsoft | MIT |
| Search model (`engine/search-…`) | TinyCLIP, Microsoft | MIT |
| JPEG and PNG codecs (`engine/mozjpeg_…`, `engine/squoosh_png…`) | jSquash / Squoosh, Google; MozJPEG, Mozilla | Apache 2.0, BSD |
| WebP codec (`engine/webp_enc…`) | jSquash / Squoosh, Google | Apache 2.0 |
| Translator (`engine/translate/`) | Bergamot, and the models of Mozilla (Firefox Translations) | MPL 2.0 |
| Outlines of the countries (`lands.json`) | Natural Earth | public domain |
| Places of towns | OpenStreetMap (Nominatim) | © OpenStreetMap contributors |
| Fonts | Asul, DM Sans | SIL Open Font License |
| Icons | Bold and Saucy by Kostas Ladauskas | CC BY 4.0 |
