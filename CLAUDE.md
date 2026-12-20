# Привіталка (Pryvitalka): New Year card maker

A phone-first web app for making a New Year greeting card from ready-made Ukrainian-style sets, your own photos and text, then saving it as PNG or JPG to send in messengers or post to stories.

- **Owner / designer:** Вероніка, who works as **CitsyArt**. The product is credited "дизайн CitsyArt".
- **Status (5 Dec 2026):** a working prototype, live in two places:
  - **GitHub Pages:** https://veronikabilous.github.io/Privitalka/, served from `index.html` on `main` (root). Every push to `main` redeploys it in about a minute.
  - **Claude artifact:** https://claude.ai/artifact/PscLrPKXafBAhjH9n2goFr. It does **not** update on push and must be republished separately (see section 8).
  - Both are **public**: every push or republish goes live for anyone who has the link.
- **Repository:** https://github.com/VeronikaBilous/Privitalka. It was made **public** on 5 Dec 2026 so the free plan can serve GitHub Pages. Everything committed, this file included, is visible to anyone.
- **Deadline:** must be usable before New Year's Eve, 31 Dec 2026. The card copy says "2027".
- **UI language:** Ukrainian and English since 9 Dec (see the English version in section 3). Every new interface text needs both dictionaries.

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
| — | Typeface | **Unbounded 700** for display and the logo, **Arsenal** for UI text (it replaced Manrope on 18 Dec, see section 3). Card fonts: Unbounded, Fixel Display, Playfair Display, Great Vibes, Caveat, Arsenal (Fixel and Great Vibes added 9 Dec). | Full, good-quality Cyrillic (ґ, є, ї, і) is mandatory. Many trendy fonts lack it or draw it badly. All four are on Google Fonts under the OFL. |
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
- **The save button is purple, `#7C3AED`** (hover `#6D28D9`), at the owner's request. It is the one deliberate exception to the single kalyna-red accent in the UI palette. The rest of the UI, including «Готово», is still red. The selected export format (PNG/JPG) is outlined in warm orange `#F29A3E` with a faint orange tint (8 Dec, at the owner's request: red felt aggressive).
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
  - **Element items:** Копіювати; Дублювати; Повернути на 90°; Скинути поворот («Вирівняти» until 18 Dec); Вирівнювання на листівці (по ширині / по висоті / у центр; «По центру листівки» until 18 Dec); Віддзеркалити and Віддзеркалити згори вниз (not for text); На передній / задній план; Прозорість 100/75/50/25%; Скинути розмір; Заблокувати.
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
- **Two save buttons and a real installable, offline PWA (7 Dec).** The owner tested on Android: the share sheet offered copy and send but no save, and the home-screen install text did not match Chrome's menu.
  - **Touch devices** now get «Зберегти зображення» (purple; «Зберегти в галерею» until 9 Dec) and «Надіслати» (purple outline, shown only when `navigator.canShare({files})` works).
    - On Android, «Зберегти в галерею» downloads the file through `<a download>`. It lands in Downloads and shows in the gallery.
    - On iPhone (`isIOS`), it opens the share sheet, because that is the only route to Photos. The hint says to pick «Зберегти зображення».
    - «Надіслати» always opens the share sheet. `save(true)` is the share path.
  - **Laptops** keep the single «Зберегти на комп’ютер» button.
  - **PWA:** `manifest.webmanifest`, `sw.js`, `icons/` (since 7 Dec CitsyArt's own icon, a winking cat with a card and a brush on lilac `#DBC2E8`. The source is `картинки/архів/Privitalka-icon.png`; its transparent rounded corners are filled with lilac. `icon-maskable-512.png` is the same art at 78% for Android's circle mask) and `fonts/` (self-hosted woff2 subsets: cyrillic, cyrillic-ext and latin, plus `OFL.txt`). Google Fonts is no longer used.
    - `sw.js` precaches every file. The page is network-first, so a push shows up on the next online visit; fonts and icons are cache-first. **Superseded on 11 Dec by controlled updates (see below): there is no `VER` or `FILES` any more.** Since 8 Dec art is cached lazily (see update package 2).
    - The service worker registers only over http(s) and not inside a frame.
  - **Install:** Android Chrome fires `beforeinstallprompt`, which shows the «Встановити Привіталку» button inside the install instructions. iPhone has no such event, so it relies on the text. The instructions are hidden when the app already runs standalone.
  - **Fixed in passing:** `.ed{display:grid}` overrode `hidden`, so after «До наборів» the editor stayed visible below the home screen. Added `.ed[hidden]{display:none}`.
- **Update package 1 (7 Dec): themes, CitsyArt's art, card from scratch.** The owner agreed the scope and decisions before building.
  - **Themes replace sets.** The home page shows theme tiles and a «З нуля» tile:
    - «Українське Різдво» merges the old Петриківка, Вишиванка and Колядна ніч sets with 14 of her pictures;
    - «Зимова казка» has 8 pictures: gnomes and cats, the things that are "not Ukrainian";
    - «Добрий ранок», «З днем народження» and «Кохання» each have one of her picture backgrounds and no own elements yet. She will add more elements per theme later.
  - **Elements and backgrounds from every theme** are available in every card. The tabs list the current theme's groups first, then the rest under theme headings ("sorted by relevance").
  - **Her art.**
    - Sources live in `art/ukr`, `art/zyma` (with `art/names.json`: display names and original file names) and `картинки/`.
    - The app uses WebP copies in `assets/`. Elements are at most 700 px, quality 0.8, 1.5 MB in total. Backgrounds are 1080×1920 and 1080×1080, 0.5 MB in total.
    - She deleted «Усміхнений гном» herself.
  - **Photos:**
    - A new photo comes in **whole** (`sh:'none'`, not cropped) and **without a frame**.
    - The shapes are Ціле / Арка / Коло / Кадр. «Кадр» is now a 4:5 crop; it used to be identical to the whole photo.
    - The frame is a separate «Без рамки / Кольорова рамка» choice, in the panel and in the menu.
  - **«З нуля» and «Своє фото» backgrounds** offer two choices. «Заповнити» covers the card and crops the edges. «Вмістити» shows the whole photo and paints the gaps one colour. The default gap colour is the photo's average colour; the theme palette and a free colour picker are also offered.
  - **No New Year wording in general places.**
    - The home lead and the meta/manifest descriptions are neutral.
    - The export file is `pryvitalka-YYYY-MM-DD.png`.
    - Greetings inside themes still say «З Новим роком!».
  - **Fixed:** the home format switch did not highlight the chosen format.
  - The service worker is `pryvitalka-v2` and precaches all 28 art files, about 2 MB.
- **Update package 2 (8 Dec): «Зимова казка» art and lazy caching.**
  - CitsyArt sent two sheets. Claude cut them into separate WebP files with transparent backgrounds (sources in `картинки/архів/Зимова казка — елементи/` and `картинки/архів/Зимові елементи — універсальні/`).
  - Group `zyma` is now «Зимові персонажі»: 8 new animals, snowmen and bullfinches, then the old gnomes and cats.
  - New group `dekor`, «Зимовий декор», has 18 items: the 14 universal elements plus the lantern, sled, house and tree from the character sheet (they are objects, not characters). It is shown in «Зимова казка» and second in «Українське Різдво».
  - New picture background `zyma` («Зимова казка», light blue) is the theme's default. Text is dark blue `#1E3A6E` with a red Caveat line; the starter card has the snowman and the fox.
  - **Lazy caching.** `sw.js` (`pryvitalka-v4`) precaches only the page, fonts and icons. Pictures in `assets/` go into a separate cache `pryvitalka-art-1` the first time they are shown, and `keepTheme(t)` in `index.html` fetches all of a theme's pictures 1.5 s after the theme opens. So the first visit stays light however many themes are added, and a theme works offline once it was opened.
  - **Offline hints** (asked by the owner). `have(src)` is true when online, when the file is in the cache (`CACHED`, filled by `scanCache()` when offline and by `keepTheme`) or already loaded. Unsaved backgrounds and elements show a cloud icon (`.tile.off`, `data-off`); tapping one shows a toast instead of adding it. Offline, the Фон and Елементи tabs start with a `.net` notice. On `online`, failed images are dropped from `IM` and reload. The home instructions («Як додати Привіталку на екран і працювати без інтернету») explain this; in the installed app only the offline part is shown.
  - A new element's default width is now at most 1.5× its file width, so small pictures (the 137 px snowflake) don't come in blurry.
- **«Надіслати» on laptops (8 Dec).** The button showed on laptops even though the code hid it: `.big{display:flex}` overrode `hidden`. That is now fixed with `.big[hidden]{display:none}`. Pressing it fell through to a download.
  - «Надіслати» now shows on any device where `canShareFiles()` is true. On Windows Chrome and Edge it opens the system «Поділитися» window.
  - `save(true)` only ever shares. If sharing fails, it shows a toast and never downloads silently.
- **Update package 3 (8 Dec): elements for «День народження», «Добрий ранок» and «Кохання».**
  - CitsyArt sent sheets and single figures; Claude cut them into 80 WebP elements. Sources are in `картинки/архів/<тема>/`, and the cut files with Ukrainian names are in `картинки/архів/<Тема> — елементи/`.
  - The light floor spots under the 8 single birthday figures were removed at the owner's request. Of the two suns she kept the larger one, «Усміхнене сонце».
  - New groups:
    - `drd` «Святковий декор» (15), `drz` «Святкові звірята» (6), `drl` «Святкові люди» (8), all in `assets/el/dr/`;
    - `rnd` «Ранковий затишок» (23) and `rnp` «Ранкові персонажі» (10), in `assets/el/ranok/`;
    - `lvp` «Закохані» (6) and `lvd` «Романтичний декор» (12), in `assets/el/love/`.
  - The theme's own groups come first, then all other groups (the owner's rule: every card has access to every element, most relevant first). «Кохання» also lists «Святкові люди» third, because its romantic adults fit both themes.
  - File names are the Ukrainian names transliterated.
- **Statistics and privacy (8 Dec).** The owner registered on GoatCounter (`https://veronikabilous.goatcounter.com`).
  - `startStats()` loads `https://gc.zgo.at/count.js` only on `veronikabilous.github.io` and not in a frame, so local tests are never counted. There are no cookies.
  - `track(path, title)` sends an event; events wait in a queue until the script loads. Events:
    - `tema-<id>` and `tema-z-nulia` («З нуля»; `tema-svoie-foto` until 11 Dec) when a theme opens;
    - `hotovo` when «Листівка готова» opens;
    - `zberehty-png|jpg` and `nadislaty-png|jpg` for saving and sending;
    - `vstanovleno` when the app is installed;
    - `zapusk-zastosunku` when the installed app starts.
  - Photos, card text and anything personal are never sent.
  - The home page has a «Конфіденційність і статистика» block (`#priv`); the owner said it is mandatory.
  - The «Повідомити про помилку» form is postponed.
- **Colour and gradient backgrounds (8 Dec).** The owner asked for plain colours and simple gradients with changeable colours.
  - The Фон tab has a «Колір і градієнт» grid of 12 presets (`FILLS`), after «Своє фото» and before the picture backgrounds.
  - Picking one opens an editor at the top of the tab: type chips (`FT`: Один колір / Згори вниз / Діагональ / Від центру), one or two colour rows (theme palette plus white, cream and ink, and a free picker `#fc-a` / `#fc-b`) and «Поміняти кольори місцями».
  - State: `S.bg={fill:{t:'solid'|'lin'|'diag'|'rad', a, b}}`, drawn by `paintFill()`; `fillCss()` makes the tile thumbnails. Switching from one colour to a gradient picks a second colour with `shade()`.
  - No pictures are involved, so these backgrounds always work offline.
  - Animation (snowfall overlay and video export) was discussed and not requested yet.
- **Copyright (8 Dec).** The home footer says «© 2026 CitsyArt» with a short note: the art belongs to the author, cards may be shared for personal use, but not sold and the art not used separately. It replaced the placeholder line «Графіка наборів поки що робоча заготовка». `NOTICE.md` in the repo says the same in Ukrainian and English and excludes the OFL fonts.
- **Third format «Допис 3:4» (9 Dec).** 1080×1440, the Instagram profile-grid shape. It sits between «Сторіс 9:16» and «Квадрат 1:1» (editor: 9:16 / 3:4 / 1:1); story stays the default.
  - `S.fmt` is `story`, `post` or `sq`; heights are in `FH`, background file suffixes in `FS` (`-story`, `-34`, `-sq`).
  - CitsyArt sent 3:4 versions of the four picture backgrounds (`картинки/архів/Privitalka_3x4.zip`); they are `assets/bg/<src>-34.webp`. The «Українське Різдво» village is drawn in code, so it needs no file.
  - Theme `start(W,H,sq,cy,p)` gets `p` = true for 3:4 and has its own layout.
  - Below 560px the home format switch moves to its own full-width row under the logo.
- **Text: contour, curves and auto-contrast (9 Dec).**
  - The text outline is now called «Контур» everywhere (it was «Обводка» in the tab and «Обведення» in the menu). When it is on, the Текст tab shows «Колір контуру» (Авто plus palette and a free picker; `L.oc`, absent = auto) and «Товщина» (`L.ow`, line width as a share of the font size, default 0.16). `olStyle(L)` gives the stroke.
  - «Форма рядка»: Пряма / Дуга / Хвиля. `L.cv` is `arc` or `wave`, `L.cb` the bend −100…100 (plus = arch up), `L.wn` the number of waves (1–3). `curve()` computes the geometry and `drawText()` draws letter by letter, all strokes first, then all fills. `tdim()` adds the curve height so selection and hit testing fit.
  - Auto-contrast: when the background changes or a text is added, `fixText()` compares each text without a contour to the background's average brightness (`bgLum()`) and switches it to the theme's light or dark colour if they are within 0.3.
  - Starter cards stay text only (the owner's decision).
  - Text colours come from the theme's `pal` plus white and near-black; since 9 Dec the row also has «Свій колір» (`#tcol`). Colour swatches have a lighter ring in dark mode so the near-black one stays visible.
- **Resize from any corner with a mouse; zoom out to 50% (9 Dec).** The owner could not resize on a laptop once the bottom-right corner left the card.
  - The selection frame and handles are drawn on a separate overlay canvas `#ov` that covers the whole `#stage`, so they show (and can be grabbed) on the grey area around the card. `draw()` renders the card without UI and then calls `drawOv()`.
  - With a mouse (`fineP`), no handle shows until the cursor comes near one of the four corners (`corners(L)`, index 0 top-left … 3 bottom-left); then a handle appears there (`hovC`) and the cursor becomes a resize arrow. Dragging any corner scales and rotates around the centre as before. On touch the handle stays at the bottom-right corner.
  - `ZMIN = 0.5`: the − button, the wheel and a pinch can zoom the view out to 50%.
- **Four more hearts (9 Dec).** Red, green, pink and purple hearts were recoloured from the blue one and added to `rnd` «Ранковий затишок» (now 27) after the blue and yellow ones. Like those two they are small (102×98).
- **English version (9 Dec, reviewed by the owner and published as 532b172).** Built on the branch `english` and merged into `main`; the checkpoint before it is the tag `pre-english` (27dc416, also on GitHub).
  - **Dictionaries:**
    - `lang/uk.js` and `lang/en.js` set `I18N.uk` and `I18N.en`. `ui` holds the interface strings under the same keys in both.
    - Ukrainian names of themes, groups, backgrounds, elements and greetings stay in the data (`THEMES`, `GR`, `BG`). `en.js` translates them by id: the theme id, the GR key, the BG key, a picture element by its file name, and a drawn element by `group.index`.
    - Missing English falls back to Ukrainian. **New art needs an English name in `lang/en.js`.**
    - `lang/REVIEW.md` is the full UA ↔ EN table, generated from these files.
  - **Interface language** is chosen in this order:
    1. the `?lang=en|uk` URL parameter;
    2. the saved choice (`localStorage` `pv-lang`);
    3. the browser language: `uk*` gives UA, anything else EN.

    The UA/EN switch is in the home header. Switching calls `applyLang()`, which rewrites:
    - the `data-i18n`, `data-i18n-html`, `data-i18n-aria` and `data-i18n-alt` elements;
    - `<html lang>`, the title and the meta description;
    - the manifest link (`manifest-en.webmanifest`, «Pryvitalka — Greeting Card Maker»).

    The card, its texts and the undo history are untouched.
  - **Greeting language** is separate from the interface language:
    - It is set with the «Українська / English» chips in the Текст tab, saved as `pv-glang`, and defaults to the interface language.
    - It picks the ready greetings, the starter texts (`gs(themeId, n, uk)`) and the text of a new label (`yourG()`).
    - It never changes text already on the card.
  - **In code:**
    - `t(key)` gives an interface string. Inside `pane()` and the home cards `t` is the theme, so they use `tt(key)`.
    - `FILLS`, `FT`, `PHS` and `TABS` now hold ids; their names are the `fill_*`, `ft_*`, `sh_*` and `tab_*` keys.
  - **Stats:**
    - New events: `lang-en` / `lang-uk` on a manual switch, and `lang-auto-en|uk` once per device on the first visit.
    - Existing event ids are unchanged. The privacy note now mentions the interface language.
  - **Service worker** is `pryvitalka-v6` (v5 at first build, bumped with the 9 Dec review corrections). The `lang/` files are network-first like the page, and they are precached together with `manifest-en.webmanifest`.
- **Laptop layout fix (9 Dec).** With a mouse (`(hover:hover) and (pointer:fine)`) the colour rows `.row.sw` and the buttons above the tabs (`#selbar`) wrap onto new lines instead of scrolling sideways, which a mouse could not do. On touch they still scroll with a finger, and `#selbar` buttons no longer shrink (`flex:none`), so longer English labels are not cut off.
- **Two more card fonts (9 Dec).** At the owner's request:
  - **Fixel Display Bold** (MacPaw, a Ukrainian-made grotesque, OFL) is `fonts/FixelDisplay-Bold.woff2`, one file for all scripts, taken from github.com/MacPaw/Fixel because it is not on Google Fonts. Its chip reads «Fixel».
  - **Great Vibes** 400 (a calligraphic script, OFL) is `fonts/GreatVibes-{cyrillic,cyrillic-ext,latin}.woff2` from Google Fonts. Its lines are thin, so on busy backgrounds it reads best with a contour.
  - `FONTS` is now Unbounded, Fixel Display, Playfair Display, Great Vibes, Caveat, Manrope (Arsenal since 18 Dec). `FNAME` holds short chip names and `FCHIP` larger chip sizes for the script fonts. Both licences are appended to `fonts/OFL.txt`.
  - Font chips and the home logo carry `translate="no"`: Chrome's page translation had turned «Caveat» into «Застереження».
  - The service worker is `pryvitalka-v7` and precaches the new font files.
- **Two morning backgrounds and windows (9 Dec).**
  - New picture backgrounds in «Добрий ранок»: `ranokK` «Ранкова кімната» (`assets/bg/ranok-kimnata-*`) and `domashnia` «Домашній затишок» (`assets/bg/domashnia-*`), after the theme's own `ranok`. The 9:16 sources were 941×1672 and are stretched to 1080×1920 with the owner's approval: backgrounds are meant to be slightly soft so characters and text stand out.
  - New element group `vikna` «Вікна» (`assets/el/vikna/`): «Вікно з фіранками» and «Вікно», 1080×1440 with transparent glass, so the background shows through the panes. They are kept at 1080 px (not 700) because they span the card. Their frame alpha (≈252) was made fully opaque. Listed in «Добрий ранок» and in «Зимова казка» after «Зимовий декор».
  - Windows are ordinary elements: they come in like any other element, and the user builds the «вид за вікном» composition. An automatic full-width placement under the other layers was tried and dropped at the owner's request.
  - **The owner's rule:** backgrounds are plain choices with nothing attached. Backgrounds and elements are combined only in a theme's starter card; everything else in the editor comes in clean.
  - «Зимова казка 2» (landscape) and «Зимова казка 3» (window with a view) are still in `картинки/`: they exist only in 3:4, and a background needs all three formats. Waiting for 9:16 and 1:1 versions from the owner.
- **Installed app title bar and no page translation (9 Dec).** On a laptop the installed app showed a red title bar: it came from `theme-color` / `theme_color` `#D92B23`. The page now sets `theme-color` per scheme (`#FFFFFF` light, `#0F1115` dark), and both manifests use `#FFFFFF`. `<html translate="no">` plus `<meta name="google" content="notranslate">` stop Chrome from auto-translating the page (it had turned «Сторіс» into «Сторінка»); the app has its own UA/EN switch. Service worker `pryvitalka-v8`.

- **Layers panel «Шари» (9 Dec, built on the local branch `layers`; checkpoint tag `pre-layers`).** From the owner's spec: select, reorder, hide and lock any object, even one fully covered by another.
  - **Opening:** the stacked-layers button `#lyBtn` in the editor header (icon only below 600px). It is not a fifth tab. The panel `#lyr` takes the place of the tabs and their pane inside `.side` (`.side.lyon`): on a laptop in the right column, on a phone as a bottom sheet under the card. `#selbar` stays visible above it. Close it with × or the button again.
  - **Rows** (`buildLyr()`, called from `tools()`): top of the list = front = the end of `S.layers`. Each row has a drag grip, a thumbnail (the picture, the SVG, a drawn canvas for photos, «Aa» in the text's font and colour), a name, an eye and a lock. `lyName()` gives the element's localized name, a quoted text preview or «Фото»; copies of one asset are numbered by `id`, so a number does not change when the layer moves. The background row is always last and has no controls.
  - **Model:** every layer gets a unique `id` (`ensureIds()` inside `keepS0()`; a copied or pasted layer with a duplicate id gets a new one). `hd:true` means hidden; absent means visible, so older cards work. `render()` skips hidden layers, so they are neither on the canvas nor in PNG/JPG. `hit()` skips them even with `all`. Hidden and locked layers get no resize handle. Locking is the existing `lk`, shared with the context menu and «Розблокувати». A hidden selected layer gets «Показати» in `#selbar`.
  - **Actions:** clicking a row calls `select(i)` and changes nothing else; Enter or Space on a focused row does the same; right-click opens the usual context menu. The eye (`data-lyv`), the lock (`data-lyk`) and drag-and-drop all go through `change()`, so undo and redo work. Dragging uses pointer events on the grip `.lg` (mouse and touch; `touch-action:none` only on the grip), shows a red drop line `.lyind`, auto-scrolls near the list edges (a 16 ms timer, not rAF, which pauses in background tabs), and on drop splices `S.layers` and selects the moved layer. «Вище / Нижче» and «На передній / задній план» still work, and the panel follows them.
  - **Saved cards:** at first the card lived only in memory; since 11 Dec it is also kept as a draft on the device (see «Draft autosave»), including `id`, `hd` and `lk`. Layer state survives format and language switches.
  - New strings in both dictionaries: `layers, lyList, lyBg, hide, showL, lyPhoto, lyText, lyDrag, lyHint, lyEmpty`. `lang/REVIEW.md` is regenerated. Text previews use «» in Ukrainian and “ ” in English.
  - **Phone fixes after the owner's test (9 Dec).** The drag grip was first named `.lg`, the same class as the UA/EN switch, which squeezed the switch into a vertical 30px column; the grip is now `.lgrip`. Below 600px the Layers button moves out of the header onto the card area, bottom-left opposite the zoom (`.zm.lyf`), and the header is compact so «9:16 3:4 1:1» and «Готово» fit from 360px. On phones the whole bottom tools area (`.side`: tabs and pane, or Layers) can be resized: drag the grab bar `.sgrab` at its top (or the Layers header) up or down; a tap toggles normal / tall. `setSheetH()` sets `#ed` grid rows inline, from 160px to 82% of the screen; dragged below 110px the panel collapses to just the 18px grab bar (`SH0`), so the card gets the whole screen, and a tap on the bar brings it back. The height is kept when Layers closes. Below 560px the home UA/EN switch sits on the logo row and shows only the chosen language with a small arrow; a tap opens the other one below it (`.lg.open`), a tap elsewhere closes it. On wider screens both stay visible side by side. Below 900px `fit()` reserves 44px at the bottom of `#stage` and the card is shifted up 22px, so the compact zoom and Layers buttons sit under the card at 100% instead of covering it.
- **Launch prep (10 Dec, from the 10 Dec product audit).**
  - `NOTICE.md` rewritten (UA + EN): Pryvitalka is a CitsyArt project; backgrounds, patterns and code made with AI assistance under her direction are part of it and come on the same terms. Rights are stated as "CitsyArt reserves all rights it holds", noting that protection for AI-assisted material depends on local law. All six fonts are listed with their copyright holders; full licences stay in `fonts/OFL.txt` (Fixel and Great Vibes were already there since 9 Dec).
  - **Link previews.** `index.html` has Ukrainian Open Graph and `twitter:` tags, a canonical URL and `hreflang` links. Crawlers do not run JavaScript, so English previews come from a separate static page `en/index.html` (share `…/Privitalka/en/`), which carries English tags and forwards people to `../?lang=en`. Both point to `og-image.png` (1200×630 PNG) in the site root: the owner's own promo image (both languages, added 10 Dec; source copy in `приклади листівок/`, which is not committed). It is not precached by `sw.js`. If it is replaced, messengers keep the old preview until their cache is refreshed.
  - `sw.js`: a navigation to `en/` is never cached as the app page; offline it redirects to `../?lang=en`.
  - Live-site tests from the pane set `localStorage.skipgc = "t"` on `veronikabilous.github.io` first (via a 404 page), so they are not counted in GoatCounter.
- **Draft autosave (11 Dec, owner's spec; plan and the three decisions approved before building).** On a phone the OS could unload the page after the app was minimised, and the unfinished card was lost because it lived only in memory.
  - **Storage:** IndexedDB database `pryvitalka` (v1), stores `draft` (key `'current'`: `{v:1, at, fmt, th, bg, layers, pids}`, where `th` is the theme **id**) and `photos` (key = photo id `pid`, value `{type, buf}`: the original file as an ArrayBuffer, for old Safari). One draft only. Undo history and selection are not saved.
  - **Serialising (`pack()`):** photo layers and a photo background keep `pid` instead of the Image (`img._pid`, `img._blob` = the picked File, set in the `#file` handler). Picture elements also keep `es` = file path; on restore `elFix()` finds the element by `es` if `g/i` no longer match (art added or reordered later), and drops it if the file is gone. Unknown layer types, missing photos and unknown fonts or backgrounds are dropped or replaced, never crash.
  - **When it saves:** `draw()` calls `schedSave()` (every edit, gesture, text keystroke, undo and image load ends in a draw), debounced 0.3 s; `setFmt` too. `saveDraft()` skips identical state (`svSig`), writes new photos once (`SAVED`) and deletes unused ones in the same transaction. On `visibilitychange` → hidden and `pagehide`, `flushDraft()` opens the transaction synchronously and calls `tx.commit()`; without that a reload right after typing lost the last change. Saving runs only when `S.dirty` (a card exists).
  - **Restore:** `loadDraft()` at startup fills `S` (format, theme, background, layers) and the home screen shows «Продовжити мою листівку» plus «Видалити чернетку». It does nothing if a card was already started.
  - **Dialogs:** a small in-app `#ask` sheet (system `confirm()` is blocked in the Claude artifact). «Видалити чернетку» asks before clearing both stores. Picking a theme or «Своє фото» while a card exists asks «Почати нову листівку?» (`fresh()`).
  - **Failure:** if storage is unavailable or a write fails, `draftErr()` shows one toast (`draftFail`) and a note under the home buttons; no repeats until a save succeeds again, which clears both. `navigator.storage.persist()` is requested once after the first successful save (not in Firefox, which would show a prompt).
  - New strings in both dictionaries: `delDraft, delQ, delP, delYes, draftDeleted, newQ, newP, newYes, cancel, draftFail, instDraft` (Safari's 7-day limit, hidden in the installed app) and `privDraft` (privacy block). `sw.js` is unchanged.
- **«З нуля» opens a blank canvas (11 Dec, owner's request).** Before, the tile was labelled «Своє фото» and opened the photo picker at once, which suggested a card from scratch needs a photo.
  - `startBlank()` now takes no photo: theme `blank`, background `{fill:{t:'solid',a:'#F6EFE3',b:'#F6EFE3'}}` (the existing «Кремовий» preset, chosen by the owner), no layers, Фон tab open with the colour editor on top, then «Своє фото», colours and gradients and every theme's backgrounds. The Елементи tab already lists every group. The `fileTo==='blank'` path is gone; the photo is added only from «Своє фото» or the Фото tab.
  - Tile: a «+» icon instead of the photo icon; `blankTile` «Чисте полотно» / "Blank Canvas", `blankDesc` «Фони й кольори, елементи з усіх тем, текст і твоє фото». `blankName` stays «З нуля».
  - Text in «З нуля»: the theme's `tx` is now `#16181D`. `addText()` still makes white text with a contour when the background is a photo, as before.
  - Stats: the event is now `tema-z-nulia` (was `tema-svoie-foto`, which old GoatCounter records keep).
  - Works with the draft and the «Почати нову листівку?» confirmation through `fresh(startBlank)`.
- **Controlled updates (11 Dec, owner's spec; plan approved, including a one-time automatic switch to the new mechanism and the pop-up on the home screen only).** Before, every push reached users silently on their next online visit.
  - **Release files:** `version.json` in the site root, generated by `node tools/release.js` from `tools/release-notes.json` (1–3 lines each in `uk` and `en`, same count). It holds `v` (a whole number), `date`, `files` (each app file's hash `h` and download size `s`, gzip for text, as GitHub Pages serves it with the repo's LF line endings), `sw` (the same for `sw.js`), `notes` (the last 20 versions) and `art` (pictures replaced under the same name, found by comparing with `tools/art-hashes.json`). The script fails if the uk and en dictionaries have different keys. `--check` only verifies that `version.json` matches the files.
  - **App files** ("shell"): `index.html`, both manifests, `lang/*.js`, `fonts/fonts.css`, `fonts/*.woff2`, `icons/*.png`. Pictures in `assets/` are not part of it; they stay in the lazy cache `pryvitalka-art-1`.
  - **`sw.js`:** caches `pv-meta` (the installed `version.json`) and `pv-app-<v>` (the shell). Everything in the shell is served from the installed version, even online, so nothing changes until the user agrees. A first install (or the old `pryvitalka-v*` worker) installs the current version at once; after that a new `sw.js` waits. `prepare` downloads only files whose hash changed (`path?v=hash`, `no-store`), checks every hash, reuses unchanged files from the old cache, and only then switches `pv-meta`; any failure deletes the half-built cache and the old version keeps working. If the browser evicted `pv-app-<v>`, `status` and `activate` rebuild it. `en/` is never cached as the app page.
  - **Page:** `checkUpd()` asks the worker for the installed version and fetches `version.json` (`no-store`, at most every 6 h: `pv-updchk`; on start, on return to the tab and on `online`). The found update is kept in `pv-upd`. Size = sum of the changed files' `s`; notes of every version newer than the installed one are merged into one list (up to 8 lines). The pop-up `#upd` (the `#ask` sheet style) opens by itself only on the home screen and once per version (`pv-updseen`); after «Пізніше» the red «Оновлення» chip `#updB` next to the logo opens it again.
  - **«Оновити зараз» (`updNow`):** first `saveNow()` (if the draft cannot be saved, the update is postponed with a toast), then `prepare`, then a waiting new `sw.js` is switched on, and the page reloads; if the editor was open, it reopens with the draft and shows «Привіталку оновлено». Other open tabs get `updated`, save their draft and reload too.
  - **Several tabs and the draft:** every draft write has a number `rev`; `localStorage` `pv-drev` = `"rev:tabId"` is the latest one. `claim()` refuses to write when another tab saved a newer draft that this tab has not seen; the tab then takes the newer draft (`adopt()` → `loadDraft(true)`) and shows `draftOther`. A `storage` event marks a tab stale; it adopts when it becomes visible. «Почати нову листівку» (`fresh`) and «Видалити чернетку» deliberately replace the draft.
  - New strings in both dictionaries: `updBadge, updTitle, updSize, updNow, updLater, updBusy, updMore, updFail, updSaveFail, updDone, updReload, draftOther`.
  - **Tested locally (11 Dec):** switch from the v8 cache; three accumulated versions in one pop-up with size; «Пізніше» and the chip; a corrupted download (old version kept); a new `sw.js` (also fixed: it had deleted the new cache on activate); an evicted cache rebuilt; offline in EN, including `en/`; two tabs: the stale tab could not overwrite a newer draft, and the last edit made just before «Оновити зараз» was saved and shown in both tabs after the reload.- **«Поділитися Привіталкою» / "Share Pryvitalka" (12 Dec, owner's spec; placement, label and stats approved).** Shares a message about the app, independent of the card.
  - **Buttons:** on the home screen right under the theme tiles (`.big.gh.apsh`, full width on phones, sized to the text from 641px), and in «Листівка готова» below the save buttons and hint, as a quiet text button above a thin line (`.apx`, not purple, so it is not mistaken for «Надіслати»). Both have `data-act="shareApp"` and `data-where` `holovna` / `hotovo`.
  - **`shareApp(where)`:** the text is `shareAppMsg` in the interface language plus a link: `…/?lang=uk` for Ukrainian, `…/en/` for English (the `en/` page gives an English link preview). `navigator.share({text})` with the link inside the text (a separate `url` made some apps drop or repeat it); closing the menu does nothing; with no share menu (or in a frame) the text is copied (`copyText()`: clipboard API, then `execCommand`) with the toast `shareAppCopied`; if copying is blocked too, the `#apc` sheet shows the selected text with «Копіювати».
  - **Stats:** `podilytysia-zastosunkom-holovna` and `podilytysia-zastosunkom-hotovo`, counted on press, nothing else sent. `priv2` mentions it.
  - Card saving and sending (`save`, `shareFile`) are unchanged; exported PNG checked byte-identical before and after.
  - New strings: `shareApp, shareAppFr, shareAppMsg, shareAppCopied, apcP, apcCopy, apcManual`.
- **Photo crop and frame colour (12 Dec, owner's spec; plan approved).**
  - **Crop:** the original stays in `L.img`; `L.cr = {x,y,w,h}` is the visible part as fractions of the photo's width and height (absent = whole photo, so old drafts and cards are unchanged; uncropped photos export byte-identical to before). `dims()` gives «Ціле» the crop's proportions; `coverR()` draws the crop with the same proportions (shapes still clip it), so nothing is distorted.
  - **Crop window** `#crop` (the export-sheet style): opened by «Кадрувати» in the Фото tab (under «Форма») and in the photo menu (after «Замінити фото», ✓ when cropped). A canvas `#crc` shows the whole photo, a darkened outside, a thirds grid and the shape outline for «Коло» / «Арка». Drag inside to move, drag a corner to resize (touch zone 24 px, mouse 12 px with resize cursors); arrows move it (Shift = 10%), Enter = «Готово», Esc = «Скасувати». «Ціле» is free; «Коло» 1:1, «Арка» and «Кадр» 4:5 (`PHA`). «Скинути» = the whole photo (or the largest centred shape-sized part).
  - `crOk()` keeps the scale (card px per photo px) and the place of the visible part, taking rotation and flips into account, and is one undo step. «Замінити фото» removes `cr`. Changing the shape after a crop fits the crop into the new shape, centred.
  - **Frame colour:** with «Кольорова рамка» the Фото tab shows «Колір рамки», the same swatch row as text (theme `pal` + white + near-black + «Свій колір» `#pfc`), stored in the existing `L.fc`. Frame shapes and width are unchanged.
  - Draft: `cr` and `fc` are saved with the layer; an invalid `cr` or `fc` is ignored on restore.
  - New strings: `crop, cropT, cropHint, cropReset, cropOk, frameColor, ownFrameColor`.
- **Two winter backgrounds (12 Dec, owner's art).** `svitanok` «Зимовий світанок» / "Winter Sunrise" (`assets/bg/zymovyi-svitanok-*`) and `khatynka` «Хатинка в снігу» / "Snowy Cottage" (`assets/bg/khatynka-v-snihu-*`), WebP q0.84 from her 1080×1920/1440/1080 JPGs, listed in «Зимова казка» right after `zyma` only (every background is available in every card anyway; owner's note). Sources are in `картинки/архів/Зимові фони — світанок і хатинка/`. A custom canvas size was discussed and declined by the owner.
- **Theme «На добраніч» / "Good Night" (14 Dec, owner's art).** Sixth theme, after «Кохання». Backgrounds (all three formats; the 9:16 sources were 941×1672 and are stretched to 1080×1920 as before): `dnKy` «Килим біля вікна» (the theme's default, `assets/bg/dobranich-kylym-*`), `dnLz` «Ліжко із зіркою», `dnKr` «Крісло біля вікна», `dnSp` «Спальня з гірляндами». Element groups in one folder `assets/el/dobranich/`: `dnz` «Сонні персонажі» (13) and `dnd` «Нічний затишок» (13; «Синій картатий плед» is named apart from the morning `kartatyi-pled`). Claude cut the two sheets (the boy on the six-character sheet was skipped at the owner's request; the single boy is kept). Starter card: «Добраніч!» (Playfair, `#1E2A5A`) and «Солодких снів» (Caveat, `#8A4B2A`) on the rug, text only. Sources are in `картинки/архів/На добраніч/` (including the unused duplicate 3:4 variants `3ef4f31b…` and `f3bba420…`), cut PNGs in `картинки/архів/На добраніч — елементи/`.
- **«Каракулі» / "Doodles", recolourable vector stickers (14 Dec, owner's SVGs; plan approved).** Group `kar`, 24 SVG files in `assets/el/karakuli/` (from `pryvitalka_doodles_svg.zip`, now in `картинки/архів/Каракулі/`; the pink curved arrow and yellow emphasis lines were dropped as colour-only repeats). Each file has one main colour (`mc` in the data, made by `vec()`) plus a white sticker outline whose shapes carry `class="wc"` (added when preparing the files). They are not drawn as images: `vload(src)` fetches and parses the SVG into Path2D items (cached in `VS`), `vpaint()` draws them, so they stay sharp at any size and never taint the export canvas; `imReady` waits for them before export, `vsvg()` makes the Layers thumbnail. Layer fields: `ec` = the user's colour (absent = original), `nw:true` = no white outline; both saved in the draft and validated on restore. UI: with a doodle selected, the Елементи tab starts with «Колір каракулі» (Оригінальний + theme palette + white + near-black + picker `#ecol`) and «Білий контур» Є / Немає; the element menu has «Колір каракулі» and «Білий контур». The group is listed right after the current theme's own groups in every theme. New strings: `kColor, kOrig, ownKColor, kContour, kOn, kOff`.
- **Element order in «З нуля» follows the background (14 Dec, owner's report).** In a blank canvas the theme has no groups, so «Каракулі» came first and the night elements last, even on a «На добраніч» background. `relTheme()` now picks, for the blank theme, the theme whose `bgs` contain the chosen background, and `elSections()` lists its groups first, then «Каракулі», then the rest. With a colour, gradient or photo background the order is unchanged (Каракулі first). In a real theme its own groups always come first, whatever the background.
- **«Копіювати листівку» / "Copy card" on laptops (14 Dec, owner's report).** On Windows, Viber and Telegram Desktop in the system «Поділитися» window only copy the file, and nothing could be pasted into the chat. In «Листівка готова» a laptop (not touch) now gets a purple-outline button `#copyBtn` under «Надіслати»: `copyImg()` puts the PNG on the clipboard (`navigator.clipboard.write` + `ClipboardItem`, always PNG, even with JPG selected), with the toast `copied` («…натисни Ctrl+V», ⌘V on a Mac via `pasteKey()`) or `copyFail`. Shown only when `canCopyImg()` (secure context, Clipboard API, not in a frame). The desktop hint gets `hintDeskCopy`. No stats event. The built-in browser pane denies all clipboard writes, so the real paste was not testable there.
- **«Емодзі» / "Emoji", recolourable vector cats (15 Dec, owner's sheet; "як каракулі").** Group `emo`, 20 lilac cat faces in `assets/el/emodzi/` (≈345 KB in all), listed right after «Каракулі» in every theme. The source was one raster sheet (1448×1086 PNG on black, now in `картинки/архів/Емодзі/` with the tracing script `trace.js` + `png.js`): Claude split it by colour (body, ear inner, pink, magenta, white, dark features), traced each colour with potrace (npm `potrace`, run from the scratchpad) and added a white sticker outline (`class="wc"`, the filled silhouette with an 18 px white stroke). The SVGs use a 3× viewBox and `fill-rule="evenodd"`, so `vpaint()` now scales by `d.w / viewBox width` (doodles have equal sizes, unchanged) and `vload()` keeps `fr` (fill rule). Recolouring as in doodles (`ec`, `nw`), but `vec(a, dir, dv)` gets `dv`: colours that follow the chosen colour, made by `vdark()` (ear inner `#BC8CCB` 20 % darker, features `#4A1A4C` 72 % darker; for a very dark colour they get lighter instead, so the face stays visible). Pink and magenta accents and the white parts keep their colour. Strings `eColor, ownEColor` («Колір емодзі»); the contour chips reuse `kContour/kOn/kOff`.
- **Adding text and object alignment (18 Dec, after usability testing; owner's spec).** Published in version 6 (18 Dec).
  - «+ Ще один напис» / "+ Add another text" (`moreText`; was "+ Add more text" in English) now sits right under the text field, before the fonts. It is the same `addtx` action; after it `#pane` scrolls to the top, where the field is. The field is never focused, so the phone keyboard does not open.
  - Every tab now opens from its top. The four tabs share one scrolling `#pane`, so «Текст» or «Фон» used to inherit the scroll of the previous tab. `pane()` resets `scrollTop` only when the tab shown differs from `paneTab`, so editing, undo and adding elements keep the scroll. While Layers are open the pane is hidden and a reset would be ignored, so it waits (`!LYR`) until Layers close.
  - In the element menu «Вирівняти» / "Straighten" is now «Скинути поворот» / "Reset rotation" (`rot0`, a counter-clockwise arrow icon); it still sets the rotation to 0° and is disabled at 0°. «По центру листівки» is now «Вирівнювання на листівці» / "Align on card" (`ctrHead`) and comes right after the rotation items. Its three buttons are built by `cmCtr()` with icons from `CTRI`, at least 48×54 px; `role="menuitem"`, because they are actions, not a choice. The `ctr` logic is unchanged.
- **«Готово» shows progress and runs once (U05, 18 Dec; a Samsung tester needed 2–3 taps).** Published in version 6 (18 Dec).
  - **Finding.** The tester's report itself was not reproduced on a Samsung. In Chrome with real touch events every tap was registered, also with the text field focused, but the export ran with no visible sign: 2.2–4 s with three 12 MP photos at 4–6× CPU slowdown, the whole download time on a slow network, and forever on a hung connection. Each extra tap started one more parallel export, which made it slower still (three taps: three exports, 6 s). So the most likely cause is missing feedback, not an ignored tap. A finger that slides about 20 px is treated by the browser as a swipe, not a tap; this was left as is.
  - **`openExport()`:** `expBusy(true)` sets `aria-busy` on the button at once (a spinner in place of the label, same width), then `painted()` lets the screen update before the heavy work. After 0.5 s, or on another tap, the toast `expBusy` appears. While `expOn` is true, further taps never start a second export.
  - If the card changes while it is being prepared (`expSig()`, the draft signature), it is drawn again, up to 3 times. If the user leaves the editor, the export stops silently.
  - **Errors:** pictures not loaded (`expNet`, also after `EXP_MAX` = 30 s) or a failed PNG/JPG (`expErr`) open the `#ask` sheet with «Спробувати ще раз». Before, a picture that failed to load was silently missing from the file. On failure the stuck requests are aborted (`VA` holds the AbortControllers for SVGs), because a retry would otherwise wait for the same hung request. Hidden layers no longer hold up the export.
  - `toast(m, ms)` takes an optional duration. The export screen, saving, sharing and the `hotovo` event are unchanged (`hotovo` is sent once per finished export). Exported PNGs are byte-identical to before.
  - New strings: `expBusy, expErr, expNet, expRetry`.
- **Arsenal instead of Manrope (F01, 18 Dec).** An editorial decision by the owner, not a finding from usability testing (unlike U01, U03 and U05). Published in version 6 (18 Dec).
  - **Font:** Arsenal by Andrij Shevchenko, version 2.001, OFL 1.1, from github.com/alexeiva/Arsenal (commit `e34db56`). `fonts/Arsenal-Regular.woff2` and `fonts/Arsenal-Bold.woff2` (about 42 KB each) are subsets of the official TTFs with the same character ranges as the other fonts (Latin, all Cyrillic, punctuation, ₴ №) plus the arrows ← →, made with npm `subset-font` from the scratchpad. Kerning and the licence fields are kept.
  - **Weights:** Arsenal has only 400 and 700. The UI's 500 renders as 400; 600 and 800 render as 700. The card font is `['Arsenal',700]`; Manrope was 800.
  - **`size-adjust:108%`** in `fonts/fonts.css`: Arsenal's small letters are lower (x-height 0.50 against 0.54), so without it all UI text would look about 8% smaller. It applies to the canvas as well. Lines are still about 5% narrower than with Manrope. Safari older than 17 ignores it and shows slightly smaller text.
  - **Old drafts:** `FOLD={Manrope:'Arsenal'}` next to `FONTS` maps removed font names when a draft is restored; only `f` changes. Any future font removal goes there. An unknown font still becomes Unbounded.
  - `sw.js` needs no change: `tools/release.js` lists `fonts/*.woff2` itself. The update downloads about 85 KB of fonts and the old Manrope files leave with the old cache.
- **Photo workflow (H01, 18 Dec, owner's spec).** Published in version 6 (18 Dec).
  - **Home tile «З власного фото» / "Start with a photo"** right after «Чисте полотно», built in the same `blank` branch of `buildSets()` with the same `.blank` style (`data-act="startPhoto"`, `fileTo='start'`). The photo picker opens first; only after the photo has decoded does `fresh()` ask «Почати нову листівку?» (if there is a draft), so cancelling, a broken file or «Скасувати» leaves the draft untouched. `openBlank(bg, tab)` is shared with `startBlank()`: theme `blank`, the photo as background (`photoBg(img)`: `cover`, average colour), the chosen format, Фото tab open. No stats event is sent for this tile.
  - **Фото tab:** two equal buttons `.pha` replace «Обрати фото з галереї»: «Фото як фон» (`bgphoto`) and «Додати фото» (`photo`). Above them is what applies to the current photo: for a selected photo layer «Кадрувати фото», «Замінити фото» (`reph`, the same `cmAct` as the menu), «Форма», «Рамка» and its colour; with nothing selected and a photo background, `bgPh()`, the same fill / fit / gap colour block the Фон tab uses. A hint (`phTap`) appears when the card has a photo that is not selected.
  - A background picked from the Фото tab stays in that tab and deselects the layer, so its controls are visible; picked from the Фон tab it works as before. The Фон tile and both context menus are unchanged.
  - New strings: `photoTile, photoName, photoDesc, phAsBg, phAsBgD, addPhotoD, phSel, phBgHead, cropPh, phTap`; `pickPhoto` was removed. Background removal (cutout) is out of scope by the owner's decision.
- **English “Good night!” starter (18 Dec).** The title was split into two lines while the Ukrainian one has one, so “Sweet dreams” ran into it. It is one line now. A starter text in `lang/en.js` `start` must have the same number of lines as the Ukrainian one, or the gap must be checked in all three formats. Cards already made are not changed.
- **Photo shapes «Серце» / Heart and «Зірка» / Star (H02, 18 Dec, owner's spec).** Published in version 6 (18 Dec).
  - `L.sh` is also `heart` or `star` (listed in `PHS`, so both appear in the Фото tab and the photo menu). The outlines are in `phPath()`, proportions (width / height) in `PHA`: heart 1.08, star `STAR_A` ≈ 1.026. Clipping, cropping, the frame and drafts use the existing code; the original photo is never changed.
  - The star has exactly seven points: `STAR` holds 14 vertices (inner radius 0.64), stretched to fill the box, so the selection frame and alignment fit it. The frame of both shapes has round joins, so the points do not turn into long spikes.
  - The menu's shape row wraps to 3 + 3 (`.cm .rw.r-shp`). A new shape needs: `PHS`, `PHA`, `phPath()` and `sh_<id>` in both dictionaries.
  - An app version without these shapes would draw such a photo as a rectangle; nothing is lost.
- **Automatic text wrapping (U02, 18 Dec, owner's spec; the control approved before building).** Published in version 6 (18 Dec).
  - **Control:** the «Ширина блоку» / "Block width" slider with an «Авто» chip, under «Розмір» in the Текст tab. There is no side handle on the card on purpose: on a phone it would sit too close to the corner handle of a one-line text.
  - **Fields:** `L.bw` is the block width in card px; `L.aw` is Auto, which wraps at `WRAP` = 90% of the card width. A layer with neither (drafts made before U02) never wraps, so it looks and exports exactly as before. Every text made by `T()` gets `aw:true`: new texts and, at the owner's request, theme starter texts too. All 36 starter cards (6 themes, 3 formats, UK and EN) export byte-identical to before, because their lines fit within 90%; keep new starter lines within that width. An old text starts wrapping only when the user moves the slider or taps «Авто».
  - **One calculation:** `tdim()` returns the lines, width and height for drawing, selection, hit testing and export. `wrapText()` breaks at spaces and keeps manual line breaks; a word wider than the block is split by whole characters (`glyphs()`, so emoji stay whole), with no hyphen. It measures at a fixed 100 px, so the breaks do not jump while the text is scaled.
  - The font size is never changed by wrapping. The «Розмір» slider keeps `bw`; the corner handle, a pinch and «Скинути розмір» scale `bw` with the font. `setBw()` keeps the left edge, centre or right edge in place, following the alignment.
  - «Дуга» and «Хвиля» are unchanged: `wrapLim()` returns 0, the slider is hidden, and the width comes back with «Пряма».
  - The undo snapshot for range sliders is now also taken on `pointerdown`, because Safari does not always focus a slider.
  - New string: `blockW`.
- **Natural letter spacing on the arc (U04, 18 Dec, owner's spec after usability testing).** Published in version 6 (18 Dec).
  - **Cause:** glyphs were never stretched. They were spaced along a circle through the middle of the line by their full widths, so on the inner side of the arc (bottoms when it bends up, tops when it bends down) neighbours ran into each other. The font's own kerning was also spread evenly over the line instead of staying in its pair. It was worst in short words, strong bends and script fonts.
  - **Solution:** `arcLay()` sets the angle between neighbours from their real outlines. `inkOf()` draws each glyph once at 100 px and stores its left and right edge for every pixel row; `step()` takes the straight-line distance (with the pair's kerning) and opens it only where some row would get too close. Sans and serif pairs keep at least 45% of their straight gap on the tightest side; script joins and crossings never get deeper than in straight text. The radius is then solved so that the total angle is still what the «Вигин» slider says.
  - Glyphs are only rotated, never scaled. The layout is computed at 100 px, cached in `AL` (glyph edges in `IK`) and scaled by the font size, so the editor, the selection frame and the export use the same one. Caching waits until the font is loaded. If the browser blocks reading pixels, the spacing falls back to plain widths with kerning.
  - **Drafts:** no new fields. An old arc text keeps its centre, font size, colour, outline and bend; only letter positions change, and a short word becomes 2–3% wider. Wave, straight and wrapped text export byte-identical to before.
  - **Measured** (6 fonts, UK and EN, short and long, bend ±50 and ±100; total overlap of neighbours): Unbounded 241 → 0 px, Fixel 235 → 0, Playfair 184 → 0, Arsenal 293 → 0, Caveat 470 → 32, Great Vibes 984 → 519 (its natural joins and swashes).
  - **Limitations:** each letter is drawn on its own, so Caveat does not use the alternate letter shapes it switches to inside a word, and Great Vibes joins can show a small kink on very strong bends. On a strong bend the outer side of the letters fans out; that is geometry. Lines of a multi-line arc are the same arc shifted down, so swashes of two lines can still touch.
- **Contrast and 44 px targets (A01–A03, 18 Dec, owner's spec).** Published in version 6 (18 Dec). Only the interface changed; exported cards are byte-identical (30 old cards and 36 theme starters).
  - **Colour tokens** next to `--acc` in `:root`; use them for anything new. `--accf` is the fill under white text (`#D92B23` in both themes), `--acct` is red text on the grey `--sf`, `--ctl` is the border of fields, swatches and the selected segment (3:1), `--pur` is purple text and outline (`#A78BFA` in dark), `--opt` is the chosen PNG/JPG card (`#D0700F` in light, still `#F29A3E` in dark). Plain `--acc` with white text fails in the dark theme (3.72:1).
  - **Targets:** every control is at least 44×44 px. Where the visible shape stays smaller, the zone is enlarged with `::after`: colour swatches (`.cl`), the «Оновлення» chip (`.updb`) and the panel grab bar (`.sgrab`, 60 px wide and reaching 26 px up onto the card area, between the Layers and zoom buttons).
  - That zone needs `.side` without `overflow:hidden`; `.ed{overflow:clip}` plus a `clip-path` on `.side` keep a collapsed panel from making the page scroll.
  - **Below 360px** the editor header shows only the current format; a tap opens the other two below it (`.tb .seg.open`, the same pattern as the language switch). From 360px all three stay visible.
  - On phones `fit()` reserves 52px under the card for the 44px Layers and zoom buttons, so the card is about 2% smaller than before.
  - A tap on the dimmed area within 0.7 s after «Листівка готова» opens no longer closes it (`expAt`): an extra tap on «Готово» used to land there.
  - This covers contrast and target size only. It is **not** a claim of WCAG conformance: screen readers, full keyboard use, 200% text zoom and other criteria were not audited.
- **iPhone freezes (IOS01, 20 Dec; a tester's Safari stopped responding while scaling and after a text colour change).** Committed locally, not published. **Still open until tested on a real iPhone**: everything was reproduced only by simulation in Chrome.
  - **Lost finger.** If the browser never sends `pointerup`/`pointercancel`, the finger stayed in `pts` and blocked the canvas until a reload. `pts` is now checked against the real touch list (`realT()`, on `touchstart`/`touchend`/`touchcancel`) and cleared by `dropPts()`, also when a new primary pointer starts or the page is hidden. The change already made becomes an undo step. The Layers grip and the crop window recover the same way.
  - **Page zoom.** It is never blocked (accessibility). While the page itself is zoomed (`visualViewport.scale` > 1.1) `#stage` gets `.pz` (`touch-action:pinch-zoom`): two fingers over the card zoom the page back, one finger still edits. Before, the page could not be zoomed out from the card. Buttons and inputs have `touch-action:manipulation` (no double-tap zoom).
  - **Colour pickers.** iOS WebKit sends `input` and `change` on every colour tap. The pane was rebuilt on `change`, which removed the input together with its picker. Never call `pane()` from a colour input's `change`: `colSync()` updates the marks in place. One opening of the picker is one undo step (`colPre`), and the auto-contrast of texts is recalculated from the colours before the picker opened.
  - Canvas memory is not a likely cause (26–34 MB at 500% zoom). The canvas is still re-created at every pause of a slow pinch; change that only if a real iPhone stutters.
- **Batched releases (12 Dec, owner's rule).** Each improvement is built, tested and committed locally on its own, but users get one combined update. Release notes accumulate in `tools/release-notes.json`; `node tools/release.js` (which raises the version number) runs only right before the final publish. No push to `main` until the owner approves the publish. Until then `release.js --check` reports a mismatch, which is expected.

---

## 4. Feedback from the other pair

**None has been received yet.** No feedback from another pair or reviewer reached this chat, so there is nothing to record. When it arrives, add it here with who gave it, the date, what they said and what was done about it, so later decisions can be traced back to it.

---

## 5. Open questions

1. **Where the "дизайн CitsyArt" credit links to.** Decided 8 Dec: it stays plain text until CitsyArt has her own website, then the credit and the © line link there. A signature on exported cards was declined for now.
2. **The final graphics.** CitsyArt redraws the sets. Still open: how many sets at launch, by what date, and in what format she delivers (SVG, or PNG with transparency; which tool she draws in). See section 7 for the format the code expects.
3. **Real offline mode and a domain.** The host is settled: **GitHub Pages** (see the status at the top). The app is installable and works offline since 7 Dec (see section 3). Still open: there is no custom domain. It runs at `veronikabilous.github.io/Privitalka/`.
4. **Does the audience actually want this?** Nobody can answer this from inside the chat. Suggested test: put the prototype in front of 10–15 people aged 18–30 by ~15 Dec, and watch whether they reach "Зберегти" and send the card on.
5. **Monetisation.** Asked early on and never answered (free / paid sets / promo). It does not block launch.
6. **UI language.** Asked early on and never answered explicitly. Currently Ukrainian only.
7. **The missing four-line brief** (see section 1).
8. **Success metric.** Not defined yet. Since 8 Dec GoatCounter counts visits, saves and sends, so «saves or sends per visitor» can now be measured.

---

## 6. Platform constraints you must know

**Inside the Claude artifact (the current prototype):**
- It runs in a sandboxed frame. `alert`, `confirm`, `prompt`, `<a download>`, Web Share and **service workers are blocked**.
- Saving goes through `claude.use("downloads")` → `downloads.save({filename, data: Blob})`. It resolves to `null` when unavailable; the code then falls back to the share sheet or a download link, which the sandbox may block, and the hint explains press-and-hold or right-click. In the Claude iOS app this opens the native share sheet.
- Only `data:` and `blob:` images load. Any other network request is blocked. Since 7 Dec the fonts are self-hosted files in `fonts/`, so a single-file artifact would fall back to system fonts. **Before republishing**, publish `fonts/` with `index.html` (publish_files takes several files), or inline the fonts.
- The file input (`<input type=file accept="image/*">`) works and is how the gallery is reached.

**On GitHub Pages** the page runs as an ordinary site, so `<a download>` and Web Share work. `claude.use` does not exist there, so `save()` goes straight to the share sheet (touch devices) or the download link (laptops).

**PWA** (done on 7 Dec; see section 3):
- Manifest, service worker and self-hosted fonts are in place. On GitHub Pages the site lives under `/Privitalka/`, so every path is relative and the manifest's `start_url` and `scope` are `./`.
- Safari may evict the cache of a site that was not added to the home screen after a few weeks unused. Installed, it stays.
- ~~Replace the `claude.use("downloads")` path with `navigator.share` / `<a download>`.~~ Done on 5 Dec as a fallback chain (see section 3).
- iPhone installation is not obvious (Safari → Поділитися → «На початковий екран»). The start screen already explains it.
- iPhone photo picking converts HEIC automatically. Large photos are drawn scaled, but test memory with 12 MP+ images on older phones.

---

## 7. Code map

The app is one file, **`index.html`**, plus the dictionaries `lang/uk.js` and `lang/en.js` (see the English version in section 3), plus the PWA files `manifest.webmanifest`, `sw.js`, `icons/` and `fonts/`. `index.html` holds CSS in `<style>` blocks, then the HTML, then one script wrapped in `{ }`. There is no build step and there are no dependencies.

**Screens:** `#home` (choose a theme or «З нуля», and a format), `#ed` (the editor), `#sheet` (the export dialog). They are toggled with `hidden` by `show(ed)`.

**Canvas.** The logical size is 1080×1920 (story), 1080×1440 (post, 3:4) or 1080×1080 (square), held in `W` and `H`. The editor canvas is scaled to fit `#stage` by `fit()`, using a ResizeObserver and DPR capped at 2. The export renders the same scene to an offscreen W×H canvas, so the editor and the export are pixel-identical. Key functions:
- `render(ctx, scene, ui)` draws the background, then the layers, then the selection UI only when `ui` is true.
- `drawLayer(ctx, L)` and `drawSel(ctx)` draw a single layer and the selection outline.

**State:** `S = {fmt, th, bg, layers, sel, tab, dirty}`. `th` is an index into `THEMES`, and `TH()` returns the current theme.
- `bg` is `{id}` (a key of `BG`), `{fill:{t,a,b}}` for a colour or gradient, or `{img, fit:'cover'|'contain', pad, auto}` for the user's photo. `pad` is the gap colour; `auto` is the photo's average colour.
- `layers` hold three layer types. Every layer also has a unique `id`, an optional `hd` (hidden; see the Layers panel) and `lk` (locked).
  - `{t:'el', g, i, x, y, s, r, fx}` is an element from group `GR[g]`; `s` is its width in logical px.
  - `{t:'tx', text, f, col, s, x, y, r, al, ol, bw, aw}` is text; `s` is the font size, `bw` / `aw` the block width (see «Automatic text wrapping») and `ol` turns on the auto-contrast outline.
  - `{t:'ph', img, x, y, s, r, sh, fr, fc, fx, cr}` is a photo (`cr`: optional crop, see «Photo crop and frame colour»); `sh` is `none` (whole, the default), `arch`, `circle`, `rect` (4:5), `heart` or `star` (seven points). `fr` turns on the frame in the theme's accent `fc`; it is off by default.
- `x` and `y` are the centre and `r` is rotation in radians.

**History:** `hist` / `fut` stacks of `snap()` copies, capped at 80. Wrap every discrete edit in `change(fn)`. Drags and pinches push one snapshot on `pointerup`. Text and size fields push one on `change`.

**Interaction** (pointer events on `#cv`):
- One finger drags a layer. The corner handle scales and rotates it, snapping to 0° and 90°.
- Two fingers pinch to scale, rotate and move.
- Tapping empty space deselects.
- On desktop, Delete removes the selected layer, Esc deselects, and Ctrl/Cmd+Z undoes (with Shift to redo).

**Themes** are the `THEMES` array.
- Each theme has: `id`, `name`, `desc`, `pal` (text and gap colours), `acc` (photo frame colour), `tx` (default text colour), `bg0`, `bgs` (keys of `BG`), `grs` (keys of `GR`), `phr` (ready greetings) and `start(W, H, isSquare, cy)`, which returns the starter layers.
- The `blank:true` theme is «З нуля».

**Element groups** are `GR` (`ukr`, `petr`, `vysh`, `nich`, `zyma`, `dekor`, `drd`, `drz`, `drl`, `rnd`, `rnp`, `lvp`, `lvd`, `dnz`, `dnd`, `emo`, `kar`, `vikna`). Each has a `name`, an optional thumbnail `bg` and `els`.

**Backgrounds** are `BG`. Each is `{n, fn}` (procedural) or `{n, src, col}`. A picture background has three files, `assets/bg/<src>-story.webp`, `<src>-34.webp` and `<src>-sq.webp`, chosen by format with `bgSrc()`. `col` is drawn until the picture loads.

**Pictures load through `im(src)`**, a cache. It returns the image once it has loaded; until then the drawing skips it, and the canvas redraws when it arrives. `openExport()` awaits every picture in the scene (`srcsOf`, `imReady`) before rendering.

**Elements** are either pictures, `{n, w, h, src}` (WebP, same origin, so the export canvas stays untainted), or plain data, `{n, w, h, shapes:[...]}`. Shape elements are drawn with `Path2D` (`paint()`) and turned into SVG for thumbnails (`svgOf()`). Shapes are made with:
- `sh(d, fill, x, y, angleDeg, scale)` for a filled path;
- `st(d, stroke, width)` for a stroked path;
- `pix(cols, rows, fn, name)` for cross-stitch motifs, where `fn(i, j)` returns a colour or `null` and each cell is 8 units.
Shared path constants: `TD` is the petrykivka teardrop petal ("зозулячий черевичок"), `SP` is a 4-point sparkle, and `Cr(r)` is a circle.

**Procedural background functions:** `wreath`, `smar`, `rowan`, `linen`, `rush`, `redc`, `sky` + `hills`, `gold`. Their thumbnails are cached per format in `thumbs`; picture backgrounds use the file itself as the thumbnail.

**Adding CitsyArt's art.**
1. She drops PNGs into `art/<theme>/` or `картинки/`.
   - `картинки/` holds only new, unprocessed material. Since 9 Dec, after art is processed and in the app, its sources, sheets and cut copies move to `картинки/архів/` (the owner's rule). Do not touch new files until she asks.
2. Crop the transparent margins.
3. Convert to WebP. Elements: at most 700 px, quality about 0.8. Backgrounds: 1080×1920, 1080×1440 and 1080×1080 (all three are needed), quality about 0.84. The last conversion ran in the browser pane: a canvas did `toBlob('image/webp')` and PUT the result to a small local node server. There is no WebP encoder on this machine.
4. Put the files in `assets/`.
5. Add them to `GR` or `BG`. Art is cached lazily and is not part of the release. A picture replaced under the same file name is detected by `tools/release.js` and its old copy is removed when users update.

Watch the total weight, because all of it is downloaded on the first visit.

---

## 8. Working on it

- **Check syntax:** extract the script and run `node --check`.
- **Look at it:** take a Playwright screenshot at 390×844 (phone) and 1280×820 (laptop). In a sandbox without network access the Google Fonts fall back, which is expected.
- **Release before every deploy:** write 1–3 lines per language in `tools/release-notes.json`, run `node tools/release.js`, and commit `version.json` (plus `tools/art-hashes.json`) with the change. **A changed app file without a new `version.json` never reaches installed users**, and a hash mismatch makes the update fail safely. Run `node tools/release.js --check` right before pushing. Keep `sw.js` able to read `version.json` of older format, and never rename `pv-meta`.
- **Deploy to GitHub Pages:** commit and push to `main`. The site updates in about a minute. Check it with `curl -s -o /dev/null -w "%{http_code}" https://veronikabilous.github.io/Privitalka/`.
- **Republish the artifact:** this is a separate step and does not happen on push.
  - Use `publish_files` with slug `b93a04fb-af78-4cd8-a4b0-1fa16323be1d`, `index.html` as the served file, the latest `base_version`, `shared_live: "public"` and `artifact_title: "Привіталка"`.
  - Keep the `downloads` capability declared.
- **Git on this machine:** no `user.name` or `user.email` is configured globally. Commits have used `git -c user.name=VeronikaBilous -c user.email=VeronikaBilous@users.noreply.github.com commit …`, matching the earlier commits. The GitHub CLI (`gh`) is not installed, so GitHub settings are changed in the browser.
- **Previewing a local file in the built-in browser:** `location.reload()` can serve a stale snapshot. Navigate to the `file:///` URL again to pick up edits.
- **Before launch:**
  - Link the CitsyArt credit.
  - Replace the placeholder art.
  - Test save and share on a real iPhone (Safari and the installed PWA) and a real Android phone (Chrome).
