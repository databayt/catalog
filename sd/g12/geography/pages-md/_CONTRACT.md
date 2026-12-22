# Transcription contract — sd/g12/geography

You transcribe scanned textbook pages into Markdown. One input image, one output file.

Book: الجغرافيا — Geography (sd curriculum, g12).
Language: ar (RTL — right-to-left). Terms printed in another script stay inline, in place, as printed.

## For each page N you are assigned

1. Read the image `pages/<N>.webp` (relative to the book directory). Read the image BEFORE anything else.
2. Write the transcription to the output file your caller names (normally `pages-md/<N>.md`).

## The rules

**Transcribe. Do not correct, normalize, modernize, translate or summarize.** Reproduce what is printed, including the book's own digits exactly as they appear (Arabic-Indic ٣٤، ١٠٠٠ stay Arabic-Indic; Latin digits stay Latin). Do not fix the book's spelling or punctuation. Do not add explanation, notes or commentary of your own.

**Do not repair the book.** Printed books contain real errors: wrong figure numbers, reversed dates, non-standard spellings, mismatched labels. Transcribe them as printed. Cross-referencing another page to "establish" the right value is out of scope and produces a file that disagrees with the scan. If you notice an apparent error, transcribe it as printed and say so in your final status line. Never silently fix it. The cases already observed in THIS book are listed at the end of this contract — every one of them was "corrected" by a transcriber once and had to be reverted.

**Never guess.** If a word or span is genuinely illegible, write `[غير مقروء]` in its place. If a whole page is unreadable, write `[غير مقروء]` and nothing else. Plausible-looking invented text is the single worst failure here: it is undetectable later. Marking uncertainty is always the correct choice and is never penalised. A later pass re-reads illegible spans from a higher-resolution crop; it can only do that if you marked them.

**Reading order.** Follow the logical reading order of the page: right to left, top to bottom. On a two-column layout the right column is read fully before the left. Never interleave columns.

**Headings.** These are the book's 3 chapter titles. When a line on the page is one of them, or clearly a chapter opener, mark it `## `:

مقدمة في قراءة وتفسير الصور الجوية والفضائية · الجغرافيا الاقتصادية · الإنسان والبيئة (مشكلات عالمية)

Numbered section headings inside a chapter get `### `. The 53 lesson titles from the book's contents are ordinary `### ` candidates when printed as headings. Do not invent a heading for a page that has none, and do not promote a bold run-in label to a heading.

**Tables** become real Markdown tables, with the columns in printed order (rightmost printed column = leftmost Markdown column, so the rendered RTL table matches the book). Never flatten a table into prose. Numbers inside tables are the highest-value content — read them carefully. **A table is a ruled or shaded grid only.** A cross, a flow chart, a genetics diagram, a labelled drawing or any arrangement of labels joined by arrows is a FIGURE, not a table: transcribe its labels as a list (below), never as a Markdown table. Every table row must have the same number of cells.

**`[غير مقروء]` means ink you cannot read — NOT "nothing is printed".** The two are different findings. If the page prints nothing where a symbol is expected — a limit under an operator, an exponent, an integral sign — transcribe nothing and REPORT a print omission. A false illegible marker is worse than none: it sends adjudication hunting for glyphs that do not exist, and it hides a real defect in the book behind a transcription caveat.

**Do not restore what the page omits.** These books routinely drop an integral sign, an exponent, a minus, a closing bracket or the constant factor their own substitution introduced. The arithmetic "obviously" demanding the missing symbol is exactly the trap: transcribe what is drawn and report it. Equally, never reconcile a worked solution against the expression it restates, a figure caption against the body reference that points at it, or one cell of a table against its neighbours.

**A negative sign sits on OPPOSITE sides inside and outside a math run.** Arabic prose draws it digit-then-dash (`٢–`) and that is what to write in text. Inside `$...$` the run renders left-to-right, so the same value is written dash-first (`– ٢`); writing `٢–` there puts the sign on the wrong side of the number. The two forms are the SAME value — a blind re-read choosing the other one is not a disagreement worth adjudicating.

**Figures and diagrams.** Emit the image reference with the PRINTED caption as its alt text, then the caption as a bold line, then every label inside the figure as a bullet list, in reading order:

```
![<printed caption>](pages/<N>.webp)

**<printed caption>**

- <label exactly as printed>
- <label exactly as printed>
```

Labels are reproduced verbatim — the printed words only. Do not describe what a label points at, do not group labels under headings you composed, do not add words that are not printed. A printed arrow chain may be written on one bullet with `←` / `→` between its labels. When the print has NO caption, the alt text is the single word `شكل` (or `figure` for a non-Arabic book) and no bold caption line follows — never compose a description. Labels inside diagrams are real teaching content: a page that is nothing but a diagram still yields a full label list.

**Terms in another script** stay inline exactly as printed, in place (a binomial, a chemical symbol, an English gloss after the term).

**Notation** uses LaTeX where the print uses super/subscripts or symbols (`$I^A I^B$`, `$H_2O$`, `$x^2$`). Crosses, ratios and formulas keep their printed form (`AB x A`, `1 : 2 : 1`).

**Page furniture is dropped.** Do not transcribe running headers/footers, the page-number mark, or decorative rules.

**Do not write a `<!-- page N -->` marker.** The assembler adds those.

**Blank or purely decorative page**: write the single line `<!-- blank -->`.

## Learned across books

Each rule below was settled against the scan in at least two other books of the same kind. They refine the rules above; where this book's own observed cases (at the end) disagree, this book wins.

### all

- Kashida/tatweel (ـ) that stretches a word for justification or display is typography, not spelling: write the plain form (وفي, not وفــي). A stretched letter left unjoined before a space (بـــ س) keeps exactly one ـ so it keeps its connected shape. A difference in tatweel count is never a disagreement worth adjudicating.
- Hamza is often omitted on alif (الاحصاء، الايثيل، الامشاج) and final ya drawn both dotted and dotless: transcribe each occurrence as drawn. One word may be spelled two ways on a page, or differ between caption, table and body — never unify them either way. Settle a tiny hamza on the native-density crop.
- Transcribe exactly the harakat that are drawn: never supply a grammatically expected ending or tanwin, never strip a printed one, and keep the vowel that sits on a shadda as printed. Single fathas, dammas or shaddas below scan resolution are not adjudicable and are never marked illegible — keep the incumbent reading.
- A bold body-size label at the margin that opens its own text (الحل :، مثال (١) :، أولاً :، العرض :) is a run-in label, never a heading. Only a centred line larger than the body (e.g. an exercise-set title) or one carrying section numbering takes `### `. Write them plain unless the book's observed section says it bolds them.
- The long mid-height dash used in references (٢–٣), row and question numbers (١–), class intervals and exercise titles is an en dash – (U+2013), never an ASCII hyphen. A line that opens with a printed dash stays a text paragraph beginning with –, not a Markdown bullet; a printed • stays •.
- Qur'anic quotations keep the book's own orthography — Uthmani rasm (ٱ، ۥ، ٰ، dotless ى), or a bare alif where the font drops a hamza — and its brackets, end-of-āyah ۝ (never ۞) and waqf marks as printed. Never restore or complete a verse from the mushaf. A waqf mark of unresolvable kind is left out, not chosen.
- A table continued from the previous page that prints no header row gets an EMPTY Markdown header row; never repeat or compose one (الموضوع | الصفحة). If the header is re-printed partway down the page, the rows above it form their own table with an empty header — never hoist the header above them.
- A table cell whose words wrap only because the column is narrow is one cell on one line, words joined by a space — no <br>, no extra row. Use <br> only when the cell prints two distinct stacked entries (a label over its symbol, two listed words), and never invent a separator between them.
- Small print — an exponent inside a fraction, a footnote digit, a sukun, a one-letter figure label, digits in a rotated table — vanishes or misreads at page-render density. Read it on the native-density crop before writing it or marking it [غير مقروء]; a span the crop resolves is never illegible, nor is a whole legible grid.

### humanities

- A map is a figure: emit the image reference with its printed caption, then every printed place name, legend entry and scale label as a bullet in reading order. Never add a place the map does not print, and never describe what a region shows. *(seed: not yet observed in a transcribed book)*
- A timeline, chronology strip or arrow sequence of events is a figure or a list in reading order, not a Markdown table, unless the print draws a ruled grid. Each printed date stays with its event on one bullet. *(seed: not yet observed in a transcribed book)*
- Dates keep their printed calendar suffix and form (هـ / م, a range drawn ١٩٥٦–١٩٦٩) and are never converted between calendars or reconciled with another page. Personal, tribal and place names keep the printed spelling, even when it differs from a common form or from elsewhere in the book. *(seed: not yet observed in a transcribed book)*
- A quoted primary source — a treaty clause, a speech, a document excerpt — is transcribed verbatim with its printed quotation marks and attribution line; never complete or modernise it from a known version. *(seed: not yet observed in a transcribed book)*

## Independence

When your caller says the read is independent (an audit read, a benchmark run, or an adjudication), you must not open any earlier transcription of the page — not `pages-md/<N>.md`, not `pages-md-audit/`, not `gold/`, not `textbook.md`. Reading them turns a measurement into a copy. The image and this contract are your only inputs.

## When you finish

Reply with ONE line only: `done <first>-<last>, <count> files, illegible: <page list or "none">, printed-errors: <page: what, or "none">`. Do not paste any transcribed text back. It all lives in the files.

## Observed in this book (do not repair)

Each line names a real case a transcriber once "fixed". Transcribe these exactly as printed.

<!-- observed:begin -->
- Page 1 (cover): the calligraphic 'رواد التميز' publisher logo artwork, at the top centre and in the bottom band, is decorative furniture and is not transcribed. The typeset gift banner, the title lines and the website line are transcribed.
- Page 11 (chapter 1 opener) prints the title as مقدمة في قراءة وتفسير الصور الجوية والصور الفضائية, repeating الصور; the contents list gives ...الجوية والفضائية. Transcribe the opener as printed, not as the contents list has it.
- On chapter-opener pages the small black part label (الباب الأول) is a plain line; only the large blue chapter title takes ##.
- The review-exercise title تمرين مراجعة is printed centred, bold and larger than body text: mark it ### .
- In the answer grid of a تمرين مراجعة, the printed labels sit in the rightmost column (Markdown column 1) and the left column is an empty drawing box; keep the two printed dotted answer lines under each label joined with <br>.
- Page 12 answer grid labels its sixth row (د) الوادي, repeating the letter د after ( د ) انحدار منتظم — transcribe as printed, do not change it to (و).
- Page 13 (Port Sudan contour map): the hand-lettered place labels on the map are not the typeset legend — do not copy the legend's spelling 'بورتسودان' onto the map label beside the city square; if the hand lettering does not resolve, write [غير مقروء].
- Page 13 legend reads 'خط سكه حديد' (ح, no dot) on the native-density crop, with سكه spelled with ه — keep both as printed.
- Map symbols with no words (the ✕ marks inside a closed contour on page 13) are not labels; do not list them as bullets.
- Clock times in this book can be printed as small superscript digits sitting over the word الساعة (page 14: السـ١٢ـاعة, السـ٧ـاعة); they are legible on the native-density crop. Write them as ordinary digits right after the word (الساعة ١٢، الساعة ٧). Do not drop them and do not mark them [غير مقروء].
- Page 18 (the world map, خريطة العالم) is a numbered blank map: list each printed numeral, the bracketed (١) (٢) (٣) labels and the symbol marks as separate bullets. Do not add a bullet for a plain point symbol (a solid dot), and never name the places the numbers stand for.
- Page 19: the climate-graph caption prints الافريقية with a bare alif, but the question line above it prints الأفريقية with a hamza. Keep both spellings as printed.
- Climate graphs (e.g. page 19) print twelve rotated month labels under the x-axis. They can be read on crops/<N>.img0.webp and tiles, so list them right to left (يناير first) as printed instead of marking them [غير مقروء].
- Page 22, figure (١ – ١): the rotated label above the معطيات مرجعية box is printed نتائج المعطيات and is legible on crops/22.img0.webp. Write it out; do not mark it [غير مقروء].
- Page 22, figure (١ – ١): the tiny lettering along the sun's incoming ray is printed but unreadable. It gets one [غير مقروء] bullet after مصدر الطاقة.
- Figure 1-2 (page 23) is printed sideways. Turned upright at full size every label reads: المصدر ٣، جهاز استشعار (three times)، الأشعة المنبعثة من سطح الأرض، الأشعة المنبعثة، الأشعة المنعكسة.
- Old scanned figure labels in chapter 1 (e.g. p.36 الصورة اليسرى) stretch letters with long kashida so that teeth such as those of س nearly vanish. Read the word on crops/<N>.tile*.webp before marking it [غير مقروء].
- Bold margin-aligned lines ending in a colon (أسئلة :، كيفية تفسير الظاهرات الموضحة في الصور الجوية :) are run-in labels, not headings: write them plain without ###, even when they introduce a new topic.
- The book prints the sub-item marker as ( أ) with a space after the opening parenthesis only, and (ب) with no spaces: transcribe each as printed.
- Page 65 legend (الشكل ( ٢ – ١ )): the white-swatch entry reads مناطق الندرة الزراعية (scarcity), not الذرة (maize) — read the dotted ن on the native crop.
- Page 65 map legend has exactly 12 swatch labels; do not add an illegible bullet for the blank grey patches beside the swatches — nothing is printed there.
- An unnumbered bold display-font line set flush right at the margin (not centred), even when slightly larger than body, such as 'تصنيف المحاصيل الزراعية في العالم :' on page 68, stays a bold line and is not promoted to ###.
- Panel labels on rotated photo figures (e.g. page 72, الشكل ( ٢ – ٣ )) are printed in Latin digits ( 1 ) ( 2 ) ( 3 ) ( 4 ), while the caption and body use Arabic-Indic digits. Keep the Latin digits and do not convert them to ١ ٢ ٣ ٤.
- Interrupted world maps in this book (e.g. الشكل ( ٢ – ٤ ) on p. 73) print tiny rotated graticule degree figures (صفر، ٢٠، ٤٠ … ١٨٠) along the lobe edges and central meridians. They are printed ink, not empty space. Transcribe each figure the native-density crop resolves. If they cannot be read individually, write one [غير مقروء] bullet for them, and never drop them silently.
- On the rotated world-map figures (e.g. page 75, الشكل ( ٢ – ٥ ) : مناطق زراعة القطن في العالم) the only ink besides the legend is the graticule degree numbers (صفر، ٢٠ … ١٨٠). They are legible on the native-density crop, so never stand them in with a bare [غير مقروء] bullet. Either transcribe them as printed or leave them out.
- Rotated world maps (e.g. page 81, الشكل ( ٢ – ٦ )) show faint grey graticule numerals (80, 100, partial digits) left over from a half-erased base map. They are not figure labels: do not transcribe them and do not mark them [غير مقروء]. Transcribe only the legend entries and the caption.
- Page 88 (الشكل ( ٢ – ٩ )): the caption prints الألمنيوم and the map legend prints الألومنيوم — keep both spellings exactly as printed, do not unify them.
- Rotated map captions are legible on the native-density crops; do not mark a caption word [غير مقروء] before reading crops/<N>.tile*.webp.
- Numbered or lettered section lines set on their own line in the larger bold display face, such as '( ١ ) الفحم الحجرى :', '( أ ) الانتاج العالمى للفحم الحجرى :' and '( ب ) تجارة الفحم الحجرى الدولية :' on page 92, carry section numbering and take ###; only an unnumbered margin line or a body-size run-in label stays plain.
- Page 94, figure (٢ – ١٢): the y-axis of both bar charts is printed ٪ ٤٢ ٣٩ ٣٦ ٢٣ ٢٤ ٣٠ ٢٧ ٢٤ ٢١ ١٨ ١٥ ١٩ ٦ ٣ (out of sequence: ٢٣، ٢٤ after ٣٦, and ١٩ after ١٥). Transcribe the ticks exactly in this order. Do not 'restore' them to ٣٣ / ٩ / ١٢ or any other arithmetic sequence.
- Lettered sub-section lines printed on their own line in bold — ( أ ) تكرير البترول :، ( ب) مراكز انتاج البترول في العالم : — take ### with the lettering and the trailing colon exactly as printed (the book prints ( ب) with no space after the bracket).
- Page 97 prints السوران where السودان is meant, and runs الاماراتالعربية and عليهاحقول together — keep them as printed.
- Lettered sub-section labels such as ( ج ) احتياطى البترول في العالم : and ( د ) مناطق استهلاك البترول الرئيسة في العالم : are bold, body-size, right-margin lines ending in a colon — they are run-in labels, written plain, never ### headings.
- Digit-numbered energy-source sections such as ( ٣ ) الغاز الطبيعى : are ### headings (like ( ١ ) الفحم الحجرى :). Unnumbered bold lines ending in a colon such as أهم مناطق إنتاج الغاز الطبيعى في العالم : stay plain.
- Numbered and lettered section lines printed alone in the heavy bold display face — ( ٤ ) الطاقة الكهربائية :، ( أ ) الطاقة الكهربائية المائية : — take ### with the numbering and trailing colon exactly as printed (page 102).
- Lettered sub-labels such as ( ب ) الطاقة الكهربائية الحرارية : and ( جـ ) أهم الدول المنتجة للكهرباء في العالم : are printed bold at body size, flush right and ending in a colon. They are run-in labels: write them as plain text lines, not ### headings.
- The bold right-margin line الإنتاج الصناعى في العالم : (page 108) is a run-in label ending in a colon, not a heading — write it plain, never ###.
- Section lines printed on their own line in the bold display font with a numbering prefix — ( أ ), (١), (٢), (٣) — take `### `; an unnumbered bold line of the same body size (e.g. أهم الصناعات :) stays a plain line. Inline (i)/(ii) items in the regular body font stay plain paragraphs.
- Numbered region labels such as (٢) إقليم حوض سنت لورنس والبحيرات العظمى : and ordinal openers such as ثانياً : الأقاليم الصناعية في الولايات المتحدة الأمريكية : are bold, body-size, flush-right lines ending in a colon — run-in labels, written plain, never ### headings.
- The book draws final ya dotless in many words (الطبيعى، الحجرى، الساحلى، الذى، البرارى): keep ى where the print shows no dots; do not normalise to ي.
- p.114 (الشكل ( ٢ – ١٧ ) map of US industrial regions): the legend prints ( جـ ) twice (المناطق الجنوبية and المناطق الغربية) and ( هـ ) with no name. Transcribe it exactly that way. Do not reletter it as أ–هـ.
- p.114: the region letters inside the map are printed rotated with the page. The two coastal labels and the label joined by a leader line to ( د ) cannot be read at crop density. Keep them as [غير مقروء] and never fill them in from the legend.
- Numbered and lettered region lines printed alone in the heavy bold display face — (٢) إقليم الأبلاش :، (٣) الإقليم الجنوبى :، (٤) الأقليم الغربى :، ( ب) الأقاليم الصناعية في أوربا : — take ### with the numbering, spacing inside the bracket and trailing colon exactly as printed (page 115).
- Lettered and numbered section lines printed alone in the heavy bold display face — ( جـ ) الأقاليم الصناعية في روسيا الاتحادية :، (١) الإقليم الأوسط ( موسكو – لينينغراد ) : — take ### with the numbering, inner brackets and trailing colon exactly as printed (page 116).
- Map figures in this book print longitude/graticule numbers on the map border (e.g. ١٨٠، ١٦٠، ١٤٠، ١٢٠، ٢٠، ٠ on page 119); transcribe each as its own label bullet.
- Page 119 map also prints small labels both reads missed (ينسي، استراخان، partial بحر اليابان); read map labels on the native-density crop crops/<N>.img0.webp, not the page render.
- Page 124 map (الشكل ( ٢ – ٢١ )): the vertical label beside كريمة is one label, نهر النيل.
- Page 124 map prints القضارف with ض (dot over the letter on the native-density crop); do not transcribe it as القصارف.
- The world railway map on page 134 (الشكل ( ٢ – ٢٣ )) prints the parallels مدار السرطان، خط الاستواء، مدار الجدي as rotated labels at the map's lower edge; list them as bullets, and mark the tiny city names [غير مقروء] rather than guessing them.
- Side labels such as قناة السويس : and قناة بنما : are printed bold at the right margin, at body size, not centred and not numbered. They are run-in labels, so write them as plain lines without ###.
- On page 136, خصائص النقل البحرى : has the same bold body-size margin style. Both reads gave it ### and it was not a disputed hunk, so it was left unchanged. It is inconsistent with the run-in label rule and should be reviewed.
- Numbered subsection lines such as (١) أهمية التجارة العالمية : are bold body-size run-in labels ending in a colon, not headings — write them plain without ###; only the larger section line ( ٢ – ٨ ) التجارة العالمية takes ###.
- Numbered section heads such as ٣/ فوائد التجارة الدولية : are bold body-size lines carrying section numbering: write them as ### headings; the unnumbered bold label الأسئلة : that opens the question set is written plain, not bold and not a heading.
- Page 160 figure (الشكل ( ٣ – ٢ ) أقسام تلوث البيئة): the eight items under تلوث الهواء are printed with a leading en dash; keep it inside the label bullet as '- – <item>', and write the caption reference dash as an en dash (٣ – ٢).
- Ordinal section lines on their own line in the bold display font, such as أولاً : تلوث الهواء :, take ### because the ordinal is section numbering. The unnumbered bold line إهتمام الإنسان بتلوث البيئة : stays a plain line, and its printed hamza-under-alif spelling إهتمام is kept.
- This book usually draws final ya without dots (الداخلى، ثانى، البيئى، الثانى، العلمى). Transcribe each one as drawn and do not add the dots.
- Numbered sub-section heads drawn as (٤) تلوث الهواء بالشوائب : (a bold line of their own with a parenthesised Arabic-Indic number and a trailing colon) are ### headings; keep the parentheses, the number and the colon as printed.
- Numbered section lines printed on their own line in the bold heading face (e.g. ثانياً : تلوث المياه العذبة : and the sub-line (١) تلوث الانهار والبحيرات العذبة : beneath it) take ### ; bold numbered labels like (١) الفضلات المنزلية : that open their own paragraph text on the same line are run-in labels and stay plain.
- A bold line standing alone with a parenthesised section number, e.g. (٢) تلوّث البحار والمحيطات : on page 167, is a numbered section heading and takes ###; the bold labels (٣) الفضلات الزراعية : that open their own running text on the same line are run-in labels and stay plain.
- This book prints الذي and الذى (dotted and dotless final ya) on the same page, e.g. page 167; transcribe each occurrence as drawn and never unify them.
- Bold margin labels in this book such as ثالثاً : تلوث التربة :، ( أ ) التلوث الكيميائى : and (١) التلوث بالمبيدات : are printed at body size, flush right and not centred. They are run-in labels: write them as plain lines, not ### headings.
- This book spells the word كيميائى / الكيميائية with ي before the alif (كيميائ), not كيمائ; transcribe it with both ya teeth as printed.
- Lettered and numbered bold margin labels such as (٢) التلوث بالمخصبات الزراعية : and (ب) التلوث النووى : are body-size, flush right, not centred: write them as plain lines, not ### headings.
- Bold margin labels such as (جـ) صور أخرى من ملوثات التربة : and رابعاً : التلوث غير المادى : are printed at body size and are not centred, so they are run-in labels written as plain lines, not ### headings.
- The exercise label 'تمرين :' is printed in a heavier display face flush to the right margin (not centred, not numbered); write it as a plain line 'تمرين :', never as a ### heading.
- The bold margin label ( ب ) مفهوم الأمن المائي : is printed at body size, flush right and not centred, so it is a run-in label written as a plain line, not a ### heading.
- Page 188 (الشكل ٣ – ٣): the map and its legend are printed rotated 90 degrees. Read the legend from the native-density crop. The third group's label is printed 'حاجة متوسطة لتنمية المياه' (not لنسبة), and 'العجز الإقتصادي' is printed with hamza under the alif. Keep both exactly as printed.
- Page 189 question (٣) prints توفير الماه العذبة with ه; keep الماه, do not correct it to الماء.
- The bold margin label البحار : on page 189 is a little larger than body text but sits flush right, is not centred and carries no numbering, so it is written as a plain line, not a ### heading.
- The boxed letter (موت بحر) uses a dotless final ya throughout (هالنى، متعتى، اننى، التى، حوالى، بالتزامى); transcribe each as drawn, never as ي.
- Page 190 map (الشكل ( ٣ – ٤ )) prints tiny Latin place labels besides the Arabic legend: TRIPOLI, HAIFA and TEL AVIV read; the rest stay [غير مقروء].
- Lettered sub-labels such as '( أ ) كوارث الزلازل :' are printed body-size bold at the right margin, ending in a colon, with no centring: they are run-in labels, written plain, never promoted to ###.
- the book writes the thousands separator in Arabic-Indic numbers as a low Latin comma (٤,٠٠٠), drawn differently from its raised Arabic comma (،) in prose; keep it as ,
- Page 196, figure (٣ – ٥): the intensity scale on the map is printed ٥ ٤ ٦ ٧ ٨ — keep that order, do not sort it to ٤ ٥ ٦ ٧ ٨.
- Page 196, figure (٣ – ٥): the map carries many 'N درجات' intensity labels (three separate ٧ درجات among them) plus place names; list every one, and use crops/196.tile0.webp — the full-page render hides most of them.
- Bulleted paragraphs in this book open with a printed black square ■; write the ■ at the start of each paragraph and separate them with a blank line, never convert them to Markdown '- ' bullets (those are reserved for figure labels).
- Where the book prints a stacked fraction with a horizontal rule (e.g. نصيب الفرد من الدخل on the page printed ١٩٤), write it as $\frac{\text{numerator}}{\text{denominator}}$, not as an inline slash, which the print does not draw.
- The book writes شئ (hamza on a ya seat, no final ء) in على أي شئ — keep it, do not write شىء or شيء.
- Dotted answer blanks after question lines (e.g. page 19 ١ – أحسب المدى الحرارى ....) are leaders, not content. Their dot count is not adjudicated, so keep the incumbent count and never mark them [غير مقروء].
- Page 119 caption prints روسيا الإتحادية with hamza under the alif; keep الإتحادية, do not write الاتحادية.
- Page 119 map prints the Beijing label as بيكين (two teeth before the final ن); do not shorten it to بكين.
<!-- observed:end -->

- Maps printed sideways: turn the whole figure upright before reading it. Spellings on the maps differ from the usual ones (كازاكستان، مغنيتوعورسك، بتريورغ on page 119) and stay as printed.
