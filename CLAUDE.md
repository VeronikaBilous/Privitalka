# Привіталка (Pryvitalka): New Year card maker

A phone-first web app for making a New Year greeting card from ready-made Ukrainian-style sets, your own photos and text, then saving it as PNG or JPG to send in messengers or post to stories.

- **Owner / designer:** Вероніка, who works as **CitsyArt**. The product is credited "дизайн CitsyArt".
- **Status (5 Dec 2026):** a working prototype, live in two places:
  - **GitHub Pages:** https://veronikabilous.github.io/Privitalka/, served from `index.html` on `main` (root). Every push to `main` redeploys it in about a minute.
  - **Claude artifact:** https://claude.ai/artifact/PscLrPKXafBAhjH9n2goFr. It does **not** update on push and must be republished separately (see section 8).
  - Both are **public**: every push or republish goes live for anyone who has the link.
- **Repository:** https://github.com/VeronikaBilous/Privitalka. It was made **public** on 5 Dec 2026 so the free plan can serve GitHub Pages. Everything committed, this file included, is visible to anyone.
- **Deadline:** must be usable before New Year's Eve, 31 Dec 2026. The card copy says "2027".
- **UI language:** Ukrainian only. All user-facing text is in Ukrainian; keep it that way unless the open question below is settled otherwise.

---

## 1. The brief

The owner described the brief in these terms (translated from Ukrainian):

> An app for New Year so people can make their own card and send it to others. They build it like a constructor and can add text. The app must work on the device autonomously, use the device's photo gallery, and have its own library of backgrounds and graphic elements. The finished card is saved in two popular formats.

A separate four-line version of the brief was meant to be pasted into the chat, but it **never arrived** (the placeholder "[paste the four lines]" was sent instead). Everything below is built on the description above. If that four-line brief turns up, check it against the decisions in section 2.

---

## 2. Decisions and why

These were settled in a question-by-question interview with the owner. Each decision is followed by its reason.

| # | Question | Decision | Why |
|---|---|---|---|
| 1 | Who is it for? | **Ages 18–30 who make things for Instagram/TikTok stories** and care about style. The owner's first instinct was "anyone, sent in messengers", so messengers still matter. | This drives the canvas format, the amount of editing control and the look. Hence **9:16 is the primary canvas and 1:1 the secondary one** (for messengers). |
| 2 | Why this instead of Canva or Instagram's own stickers? | **Modern Ukrainian-ness**: a contemporary take on petrykivka, vyshyvanka cross-stitch and winter carol traditions, with greetings that don't feel like a post-office card. | The audience already has free tools that do everything. A distinct visual identity is the reason to exist. |
| 3 | Where does a card start? | **From an aesthetic set.** The user picks a set and gets a matching background, elements, font and palette, then composes freely inside it. | A balance between a fixed template (safe but samey) and a blank canvas (free but easy to make ugly and off-style). |
| 4 | Where does it live, and by when? | **A PWA (installable web app), shared by link.** No app stores for now. | It is 5 Dec. A new personal Google Play account must run a 14-day closed test with 12+ testers before it may apply for production, and Apple review slows before the holidays. A PWA can launch in a day with no review. |
| 5 | Who draws the graphics? | **Claude made placeholder vector graphics for three sets; CitsyArt will replace them with her own.** | It gets the app working now. The placeholders are deliberately restrained (geometric motifs, limited palettes) so they act as a frame rather than set the final style. |
| — | Export formats | **PNG** (best quality) and **JPG** (smaller, easier to send). PDF for printing was considered and dropped. | These are the two formats people actually send and post. |
| — | Saving and sending | **Through the system share sheet.** On iPhone the user taps "Поділитися" and picks "Зберегти зображення" or sends straight to Telegram/Viber/Instagram. The UI says this in a hint. | A web app cannot write to the photo gallery directly. Without the hint, users think the button is broken. |
| — | Product framing | **A standalone product** named **Привіталка**, design credited to **CitsyArt**. | The owner's choice. It is not just a promo for her Etsy shop. |
| — | Typeface | **Unbounded 700** for display and the logo, **Manrope** for UI text. Card fonts: Unbounded, Playfair Display, Caveat, Manrope. | Full, good-quality Cyrillic (ґ, є, ї, і) is mandatory. Many trendy fonts lack it or draw it badly. All four are on Google Fonts under the OFL. |
| — | UI palette | White ground `#FFFFFF`, ink `#16181D`, one accent of kalyna red `#D92B23`. Dark theme: ground `#0F1115`, accent `#F0463C`. | The interface stays quiet so the card carries all the colour. |

### Risks named before building, and how they are handled

1. **Graphics turning into kitsch ("шароварщина")** would kill the whole idea. Placeholders are kept geometric and restrained, and CitsyArt's own art will replace them.
2. **Formats were unclear.** Settled as PNG + JPG.
3. **No direct save to the gallery from the web.** Handled through the share sheet plus an explanatory hint.
4. **"Offline" still needs the internet once.** The first visit downloads everything, so the weight of each set must be watched from day one.
5. **Pinch-zoom on the page fights pinch-scale on an element.** The canvas uses `touch-action:none`, and two-finger gestures scale and rotate the selected layer.
6. **Cyrillic in fonts.** Only fonts with full, good Cyrillic are used.
7. **Name, purpose and credit were missing.** Settled: Привіталка, a standalone product, credited to CitsyArt.

---

## 3. What changed along the way

- **Native app → PWA.** The first recommendation was Flutter for iOS + Android. It was dropped for the deadline (see decision 4). A native app is possible for a later season.
- **"Anyone, in messengers" → "18–30, stories first".** The owner picked the stories audience but still wants messenger sending, so 1:1 stays as a second format and both formats can be switched at any time, including mid-edit.
- **The chat language switched to Ukrainian partway through** at the owner's request, and the product copy is Ukrainian.
- **Phone layout fix after the first render.** The editor's tool panel was sized `auto` with `max-height:46%`, which left a dead gap at the bottom of phone screens and shrank the card. The grid rows are now `auto minmax(0,1fr) minmax(220px,44%)`.
- **File sizes in the export sheet** now use a non-breaking space ("87 КБ") so the number and unit never split across lines.
- **The `downloads` capability was declared** on the artifact so the save button works inside Claude. Without it the page falls back to a "press and hold the image" hint.
- **The artifact became public** after the first publish (the owner shared it). Republishing now needs `shared_live: "public"`.
- **Saving on a laptop (5 Dec).** The save button only showed the press-and-hold hint whenever `claude.use("downloads")` was unavailable, which was useless on a laptop. It now tries, in order: Claude's `downloads.save`, then on touch devices `navigator.share({files})`, then an `<a download>` link. On a laptop the button reads «Зберегти на комп’ютер» and the hint mentions the Downloads folder and right-click «Зберегти зображення як…».
- **The save button is purple, `#7C3AED`** (hover `#6D28D9`), at the owner's request. It is the one deliberate exception to the single kalyna-red accent in the UI palette. The rest of the UI, including «Готово» and the selected-format outline, is still red.
- **Export sheet on phones (5 Dec).** The owner tested it on an Android phone. The hint no longer says «На iPhone…». Below 600px the preview now sits on top, PNG and JPG sit side by side, and the button is below them. Before, the narrow side column made the text wrap into many lines. Phone vs laptop (`pointer:coarse`) is checked every time the sheet opens, not only at page load.
- **Renamed `Привіталка.html` → `index.html`** so GitHub Pages serves it at the site root.
- **Zooming the card in the editor (7 Dec).** The owner asked to zoom inside the card window so she can edit small elements. Zoom goes from 100% to 500%, and the view lives in `VW = {k, x, y, bw, bh}`. (`V` was already taken by the vyshyvanka palette.) The canvas element is resized and translated inside `#stage`, so `lp()` and `U()` keep mapping correctly through `getBoundingClientRect`. Pointer events now live on `#stage`, not `#cv`:
  - Two fingers that start on empty space zoom the view. Two fingers on the selected layer still scale and rotate that layer.
  - One finger on empty space pans; a tap without movement deselects.
  - The wheel or a trackpad pinch zooms; the corner buttons − / % / + work too, and tapping % fits the card.
  - The backing store is re-rasterised 160 ms after a gesture and capped at about 12 MP. A view change never enters undo history.
  - `fit(true)` resets the view; this happens when a set opens and when the format changes.
- **Element context menu (7 Dec).** The owner asked for a menu on each element and picked every proposed item.
  - **How it opens:** long-press (500 ms, touch or pen only, cancelled by 8 px of movement or a second finger), right-click, or the «Ще» button in `#selbar`. It is rendered into `#cm` by `menuHTML(i)`, and the actions live in `cmAct(a, v)`.
  - **Element items:** Копіювати; Дублювати; Повернути на 90°; Вирівняти; Віддзеркалити and Віддзеркалити згори вниз (not for text); На передній / задній план; По центру листівки (по ширині / по висоті / у центр); Прозорість 100/75/50/25%; Скинути розмір; Заблокувати.
  - **Text adds:** Змінити текст, Шрифт і колір, Обведення.
  - **Photo adds:** Замінити фото, Форма, Рамка. They are followed by Видалити.
  - **Empty space:** Вставити (at the pressed point), Додати напис, Додати фото, Змінити фон.
  - **New layer fields:**
    - `fy` is the vertical flip.
    - `op` is opacity; it is absent when 1.
    - `lk` is locked. `hit()` skips locked layers unless `all` is passed, and locked layers show no resize handle. `#selbar` then shows «Розблокувати».
    - `s0` is the original size; `keepS0()` sets it on creation.
  - **Keyboard:** Ctrl/Cmd+C, V and D copy, paste and duplicate. The arrow keys move through the menu, and Esc closes it.
  - **Deployed** to GitHub Pages on 7 Dec. The artifact was not republished.
- **Saving from a phone on claude.ai does not work for signed-out viewers (7 Dec).** In the artifact the sandbox blocks Web Share and downloads, and `downloads.save` apparently needs a signed-in Claude user. The «Увійти» bar is claude.ai's own and cannot be removed. When the page is in a frame on a touch device and nothing worked, the hint now explains press-and-hold and links to the GitHub Pages site. **Decision:** share the GitHub Pages link with people; the artifact is only for the owner's own preview. The artifact was not republished with the 7 Dec changes.

---

## 4. Feedback from the other pair

**None has been received yet.** No feedback from another pair or reviewer reached this chat, so there is nothing to record. When it arrives, add it here with who gave it, the date, what they said and what was done about it, so later decisions can be traced back to it.

---

## 5. Open questions

1. **Where the "дизайн CitsyArt" credit links to:** Instagram, Etsy or a website? It is plain text for now. Fix before launch.
2. **The final graphics.** CitsyArt redraws the sets. Still open: how many sets at launch, by what date, and in what format she delivers (SVG, or PNG with transparency; which tool she draws in). See section 7 for the format the code expects.
3. **Real offline mode and a domain.** The host is settled: **GitHub Pages** (see the status at the top). Still open: the app is not yet offline or installable (manifest, service worker and self-hosted fonts are missing; see section 6), and there is no custom domain. It runs at `veronikabilous.github.io/Privitalka/`.
4. **Does the audience actually want this?** Nobody can answer this from inside the chat. Suggested test: put the prototype in front of 10–15 people aged 18–30 by ~15 Dec, and watch whether they reach "Зберегти" and send the card on.
5. **Monetisation.** Asked early on and never answered (free / paid sets / promo). It does not block launch.
6. **UI language.** Asked early on and never answered explicitly. Currently Ukrainian only.
7. **The missing four-line brief** (see section 1).
8. **Success metric.** Not defined. Saves or shares per visitor is the obvious candidate.

---

## 6. Platform constraints you must know

**Inside the Claude artifact (the current prototype):**
- It runs in a sandboxed frame. `alert`, `confirm`, `prompt`, `<a download>`, Web Share and **service workers are blocked**.
- Saving goes through `claude.use("downloads")` → `downloads.save({filename, data: Blob})`. It resolves to `null` when unavailable; the code then falls back to the share sheet or a download link, which the sandbox may block, and the hint explains press-and-hold or right-click. In the Claude iOS app this opens the native share sheet.
- Only `data:` and `blob:` images load. Fonts load from Google Fonts. Any other network request is blocked.
- The file input (`<input type=file accept="image/*">`) works and is how the gallery is reached.

**On GitHub Pages** the page runs as an ordinary site, so `<a download>` and Web Share work. `claude.use` does not exist there, so `save()` goes straight to the share sheet (touch devices) or the download link (laptops).

**For the real PWA launch** (still to do):
- Add `manifest.webmanifest` (name "Привіталка", icons, `display: standalone`, theme colour `#D92B23`) and a service worker that precaches `index.html` and the fonts. On GitHub Pages the site lives under `/Privitalka/`, so use relative paths and set the manifest's `start_url` and `scope` to `./`.
- **Self-host the fonts.** Google Fonts will not be available offline. Use woff2 with the Cyrillic subset.
- ~~Replace the `claude.use("downloads")` path with `navigator.share` / `<a download>`.~~ Done on 5 Dec as a fallback chain (see section 3).
- iPhone installation is not obvious (Safari → Поділитися → «На початковий екран»). The start screen already explains it.
- iPhone photo picking converts HEIC automatically. Large photos are drawn scaled, but test memory with 12 MP+ images on older phones.

---

## 7. Code map

Everything is one file, **`index.html`**: CSS in `<style>` blocks, then the HTML, then one script wrapped in `{ }`. There is no build step and there are no dependencies.

**Screens:** `#home` (choose a set and a format), `#ed` (the editor), `#sheet` (the export dialog). They are toggled with `hidden` by `show(ed)`.

**Canvas.** The logical size is 1080×1920 (story) or 1080×1080 (square), held in `W` and `H`. The editor canvas is scaled to fit `#stage` by `fit()`, using a ResizeObserver and DPR capped at 2. The export renders the same scene to an offscreen W×H canvas, so the editor and the export are pixel-identical. Key functions:
- `render(ctx, scene, ui)` draws the background, then the layers, then the selection UI only when `ui` is true.
- `drawLayer(ctx, L)` and `drawSel(ctx)` draw a single layer and the selection outline.

**State:** `S = {fmt, lib, bg, layers, sel, tab, dirty}`
- `bg` is `{set, i}` (an index into a set's backgrounds) or `{img}` (the user's photo).
- `layers` hold three layer types:
  - `{t:'el', set, i, x, y, s, r, fx}` is a set element; `s` is its width in logical px.
  - `{t:'tx', text, f, col, s, x, y, r, al, ol}` is text; `s` is the font size and `ol` turns on the auto-contrast outline.
  - `{t:'ph', img, x, y, s, r, sh, fr, fc, fx}` is a photo; `sh` is `arch`, `circle` or `rect`, and `fr` turns on the frame in the set's accent `fc`.
- `x` and `y` are the centre and `r` is rotation in radians.

**History:** `hist` / `fut` stacks of `snap()` copies, capped at 80. Wrap every discrete edit in `change(fn)`. Drags and pinches push one snapshot on `pointerup`. Text and size fields push one on `change`.

**Interaction** (pointer events on `#cv`):
- One finger drags a layer. The corner handle scales and rotates it, snapping to 0° and 90°.
- Two fingers pinch to scale, rotate and move.
- Tapping empty space deselects.
- On desktop, Delete removes the selected layer, Esc deselects, and Ctrl/Cmd+Z undoes (with Shift to redo).

**Sets** are the `SETS` array. Each set has `name`, `desc`, `pal` (palette; `pal[0]` is the ground), `acc` (photo frame colour), `tx` (default text colour), `els`, `bgs` (`[name, drawFn(ctx, W, H)]`), `bg0` (the starter background) and `start(W, H, isSquare, cy)`, which returns the starter layers.

**Elements** are plain data, `{n, w, h, shapes:[...]}`, drawn with `Path2D` (`paint()`) and turned into SVG for thumbnails (`svgOf()`). There are no image files, so nothing can taint the canvas on export. Shapes are made with:
- `sh(d, fill, x, y, angleDeg, scale)` for a filled path;
- `st(d, stroke, width)` for a stroked path;
- `pix(cols, rows, fn, name)` for cross-stitch motifs, where `fn(i, j)` returns a colour or `null` and each cell is 8 units.
Shared path constants: `TD` is the petrykivka teardrop petal ("зозулячий черевичок"), `SP` is a 4-point sparkle, and `Cr(r)` is a circle.

**Backgrounds** are procedural functions: `wreath`, `smar`, `rowan`, `linen`, `rush`, `redc`, `sky` + `hills`, `gold`. Their thumbnails are cached per format in `thumbs`.

**Swapping in CitsyArt's art.** For the current approach, deliver SVG paths, which go into `shapes`. To use raster PNGs instead, add a `{t:'img'}` element type drawn with `drawImage`. Keep the images as same-origin files or `data:` URIs so the export canvas stays untainted. Keep the total weight of each set small, because it is all downloaded on the first visit.

---

## 8. Working on it

- **Check syntax:** extract the script and run `node --check`.
- **Look at it:** take a Playwright screenshot at 390×844 (phone) and 1280×820 (laptop). In a sandbox without network access the Google Fonts fall back, which is expected.
- **Deploy to GitHub Pages:** commit and push to `main`. The site updates in about a minute. Check it with `curl -s -o /dev/null -w "%{http_code}" https://veronikabilous.github.io/Privitalka/`.
- **Republish the artifact:** this is a separate step and does not happen on push.
  - Use `publish_files` with slug `b93a04fb-af78-4cd8-a4b0-1fa16323be1d`, `index.html` as the served file, the latest `base_version`, `shared_live: "public"` and `artifact_title: "Привіталка"`.
  - Keep the `downloads` capability declared.
- **Git on this machine:** no `user.name` or `user.email` is configured globally. Commits have used `git -c user.name=VeronikaBilous -c user.email=VeronikaBilous@users.noreply.github.com commit …`, matching the earlier commits. The GitHub CLI (`gh`) is not installed, so GitHub settings are changed in the browser.
- **Previewing a local file in the built-in browser:** `location.reload()` can serve a stale snapshot. Navigate to the `file:///` URL again to pick up edits.
- **Before launch:**
  - Link the CitsyArt credit.
  - Replace the placeholder art.
  - Remove the footer line "Графіка наборів поки що робоча заготовка".
  - Add the manifest and service worker, and self-host the fonts.
  - Test save and share on a real iPhone (Safari and the installed PWA) and a real Android phone (Chrome).
