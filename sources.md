# «ВсеЖалюзи» — материалы макета

Откройте `index.html` в браузере. Страница работает с локальными HTML, CSS, JS, фото и шрифтами. `preview.png` — снимок страницы при ширине 1440 px.

## Референсы

- [ЦСН](https://arturpolygalov18-commits.github.io/csn-concept/) — масштаб шрифта, ритм сетки, поэтапное появление первого экрана, выход детали за рамку и подсветка текста при прокрутке.
- [Amber Remont](https://arturpolygalov18-commits.github.io/website-examples-2026-11/amber-remont/) — две равные панели, заголовок слева, большая фотография интерьера справа и основное действие внизу.
- [Material Index](https://buddilov.com/en/catalog/material) — смена изображения при выборе образца. В макете для «ВсеЖалюзи» форма рамы, ракурс и положение элементов сохраняются при смене изделия. При переключении полотно поднимается к коробу, затем опускается выбранная модель. Ламели складываются у верхней планки. Живой пример и исходники Buddilov доступны по подписке Pro.

## Сведения и изображения

- [Галерея «Зебра»](https://xn--54-6kchpgiiz0d1i.xn--p1ai/gallery/rulonnye-shtory-zebra-foto/) и [оригинал снимка](https://xn--54-6kchpgiiz0d1i.xn--p1ai/wp-content/uploads/2022/09/img_0175.webp). Исходная фотография сохранена в `assets/zebra-original.webp`, отретушированный референс — в `assets/zebra-kitchen.png`.
- [Логотип компании](https://xn--54-6kchpgiiz0d1i.xn--p1ai/wp-content/uploads/2022/03/logo-new.svg) — оригинал `assets/logo.svg`. В `assets/logo-dark.svg` все контуры оригинала окрашены в один тёплый белый цвет для тёмной шапки.
- `assets/comparison-scenes.png` — фотореалистичные примеры изделий на окне из встроенного ImageGen. Одна фотография пустого окна служит фоном. Из остальных ячеек берутся образцы ткани, ламелей и коробов для отрисовки изделий на этом фоне. Подпись «Пример визуализации» отмечает назначение изображений.
- [Контакты](https://xn--54-6kchpgiiz0d1i.xn--p1ai/kontakty/) и [галерея работ](https://xn--54-6kchpgiiz0d1i.xn--p1ai/category/gallery/) — телефон в шапке и переход к работам компании.
- [Роллайт](https://xn--54-6kchpgiiz0d1i.xn--p1ai/catalog/rulonnye-shtory/rollajt-kassetnaya-sistema/), [Зебра на створку](https://xn--54-6kchpgiiz0d1i.xn--p1ai/catalog/shtory-zebra/shtory-zebra-den-noch/) и [Изотра-Хит](https://xn--54-6kchpgiiz0d1i.xn--p1ai/catalog/gorizontalnye-zhalyuzi/izotra-xit/) — модели на створку.
- [Классические рулонные шторы](https://xn--54-6kchpgiiz0d1i.xn--p1ai/catalog/rulonnye-shtory/rulonnye-shtory-klassicheskie/) и [Зебра MGS](https://xn--54-6kchpgiiz0d1i.xn--p1ai/catalog/shtory-zebra/zebra-v-sisteme-mgs/) — модели для оконного проёма.
- [Manrope](https://fonts.google.com/specimen/Manrope) — локальные файлы шрифта, лицензия SIL OFL в `assets/OFL-manrope.txt`.

Запрос на замер демонстрационный. В Chrome при 1280 и 1440 px проверены загрузка фото, переход к сравнению, обе схемы крепления, выбор пяти вариантов, стабильность кадра и кнопки, передача выбора в форму и проверка формы. Также проверены появление элементов при прокрутке, единый контур открытой створки, анимация смены кадра и быстрое переключение между моделями.

## Ретушь

Встроенный ImageGen использован для локальной ретуши на основе оригинала. Запрос к инструменту:

> Precisely restore this original portrait real installation photo. Remove only the translucent white company watermark across the center. Keep the same original 3:4 portrait image borders, all three full windows, all roller blind strips, their positions, hanging lamps, chairs, room architecture, original colors, lighting, and the outdoor view. Retain every other object in the same position. Do not zoom, do not recrop. Photographic restoration only.

## Кадры подбора

Встроенный ImageGen. Запрос к инструменту:

> Create exactly ONE six-panel photoreal interior comparison contact sheet, clean borderless FULL BLEED in a mathematically exact 3 columns × 2 rows grid; all six cells exactly equal dimensions, no labels, no gutters, no separators, no lettering. Overall landscape 3:2. In EACH cell, show THE EXACT SAME STATIC camera shot of ONE double white PVC casement window in a renovated pale warm taupe plaster apartment wall, straight-on and truly centered, charming white stone sill, glimpse of soft leafy outdoor light, restrained natural materials. Architectural registration is essential: geometry must remain exactly the same in all six cells, identical two panes with central white mullion, recess, sill, camera position, framing, and proportions. The single window opening occupies 69% of cell width, 59% of cell height, begins 15% from left and 16% from top in every cell. Wide margins of taupe wall around all sides. Only the mounted window treatment changes. Reading order top-left: two warm oatmeal translucent textured cassette roller blinds individually fitted directly to the two sashes, partly lowered, separate white cassette boxes and runners. Top-middle: two creamy zebra day-night blinds fitted individually on the sashes, alternating approximately seven broad opaque woven horizontal bands and lighter transparent mesh bands, lowered enough to clearly see bands. Top-right: elegant thin warm-white aluminum horizontal venetian slats mounted separately on two sashes, visibly turned halfway with daylight softly visible between real slats. Bottom-left: one single natural sand linen roller blind over the entire opening covering the center mullion across its width, one wall-mounted top roller, partially lowered. Bottom-middle: one single wide charcoal-beige zebra day-night blind covering the entire opening with clear alternate mesh and fabric bands on one continuous wide material, slightly lowered. Bottom-right: the bare same window, no blind. High fidelity real textiles, visible aluminum slats with small depth and rail shadows, natural edge shadows and daylight like a real professional catalogue, same clean unobtrusive scene, architectural product photography. No obvious compositing. Do not shift or restage the room between cells. No furniture inside the borders, no plants protruding into window. Again 3 columns by 2 rows.




## Открытая створка на первом экране

`assets/open-zebra.png` — визуализация, подготовленная встроенным ImageGen по фотографии трёх штор «Зебра». На фото-референсе все створки закрыты. Для композиции первого экрана изменены положение левой створки, ракурс и окружение. Вёрстка показывает один снимок с общим контуром панели и створки.

Запрос к инструменту:

> Create a photoreal architectural visualization based on the provided real three-window interior with green zebra day/night blinds. Produce a square 1:1 editorial photograph for a website. Deliberately redesign the camera framing for one continuous identifiable foreground object to break the left border of a website photo card. Three adjacent tall white PVC casements span the scene with premium muted forest-green day/night blinds. The leftmost casement is right-hinged and swings into the room toward the left of the photograph, its FREE left vertical corner and handle well inside the image (x about 10%), its fixed hinge at x about 32%. Its projecting entire silhouette traces a clear tall trapezoid, with long diagonal upper and lower white edges. Show the entire projecting sash with the attached patterned blind fully inside the image. Keep 12% air above its top edge and 18% below its bottom edge. The patterned fabric covers the upper half to two-thirds of each sash so the glass and fresh daylight garden outside are clearly visible. Other two window bays must be clearly visible and closed in the background. Crisp convincing joins and hardware. Neutral warm plaster behind the projecting edge for clean silhouette. White window sill, a little surrounding interior, soft daylight. Simplify the room: no lamps in front of windows, no countertop appliances, no chairs. Natural, subtle color, restrained photographed atmosphere. Camera slightly off-axis, all window edges straight; no collage, no mockup UI, no lettering, no logo. The resulting photograph is one contiguous scene with the open window sash and blind physically connected in perspective.

Шапка, меню и первый экран перенесены из локального проекта ЦСН (sites/csn-seo): index.html, styles.css, tablet.css, mobile.css, site-navigation.css, site-navigation.js и entry-motion.css. Тексты, иллюстрации и действия адаптированы к компании.

Тематическая вставка после первого экрана. Предметная иллюстрация на прозрачном фоне подготовлена встроенным ImageGen. Файл assets/wood-blind.png.

Запрос к ImageGen:

> Isolated product photograph on fully TRANSPARENT background, one designer natural-oak horizontal Venetian blind, partially lowered, viewed in three-quarter perspective from slightly below so the single thick oak headrail slopes upwards to the right across the composition. Warm honey ash wood grain, many thin angled parallel slats, visible narrow woven ladder cords. Realistic softly lit matte wood, clean crisp physically continuous outer contour. Landscape 3:2, fill canvas to margins, only a single connected assembled blind, no floor no room no wall no graphics no text. Natural alpha cutout in between slats if gaps visible. Premium architectural catalogue photography. The long upper headrail will protrude above a website banner, lower slats will be cropped by its bottom edge.

Обновлённая иллюстрация жалюзи с нижней рейкой — assets/wood-blind-complete.png. Встроенный ImageGen.
> Complete product catalog packshot of a single wide honey oak Venetian window blind, follow the attached product material, but pull camera well back to show the ENTIRE finished product: both end caps of the top headrail, every single slat from left end to right end, three narrow woven cords terminating neatly in a solid full-width wooden BOTTOM RAIL, clearly distinct below the lowest slat. All four corners and a generous empty 10% margin surrounding the product on every side. Seventeen slats partially open, sober 3/4 camera, subtle rising perspective towards right. Freestanding assembled product isolated on truly transparent background. No text, wall, floor, frame or decor. Wide landscape 3:2 photograph. Do not crop any part of the object.
