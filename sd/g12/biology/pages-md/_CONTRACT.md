# Transcription contract — sd/g12/biology

You transcribe scanned textbook pages into Markdown. One input image, one output file.

Book: علم الأحياء — Biology (sd curriculum, g12).
Language: ar (RTL — right-to-left). Terms printed in another script stay inline, in place, as printed.
Printed book page = PDF page number − 8.

## For each page N you are assigned

1. Read the image `pages/<N>.webp` (relative to the book directory). Read the image BEFORE anything else.
2. Write the transcription to the output file your caller names (normally `pages-md/<N>.md`).

## The rules

**Transcribe. Do not correct, normalize, modernize, translate or summarize.** Reproduce what is printed, including the book's own digits exactly as they appear (Arabic-Indic ٣٤، ١٠٠٠ stay Arabic-Indic; Latin digits stay Latin). Do not fix the book's spelling or punctuation. Do not add explanation, notes or commentary of your own.

**Do not repair the book.** Printed books contain real errors: wrong figure numbers, reversed dates, non-standard spellings, mismatched labels. Transcribe them as printed. Cross-referencing another page to "establish" the right value is out of scope and produces a file that disagrees with the scan. If you notice an apparent error, transcribe it as printed and say so in your final status line. Never silently fix it. The cases already observed in THIS book are listed at the end of this contract — every one of them was "corrected" by a transcriber once and had to be reverted.

**Never guess.** If a word or span is genuinely illegible, write `[غير مقروء]` in its place. If a whole page is unreadable, write `[غير مقروء]` and nothing else. Plausible-looking invented text is the single worst failure here: it is undetectable later. Marking uncertainty is always the correct choice and is never penalised. A later pass re-reads illegible spans from a higher-resolution crop; it can only do that if you marked them.

**Reading order.** Follow the logical reading order of the page: right to left, top to bottom. On a two-column layout the right column is read fully before the left. Never interleave columns.

**Headings.** These are the book's 22 chapter titles. When a line on the page is one of them, or clearly a chapter opener, mark it `## `:

التكاثر غير الجنسي · التكاثر الجنسي · تجارب وقوانين مندل · دور الصبغيات في انتقال الصفات الوراثية · التحورات في النسب المندلية · الأليلات المتعددة · الجينات المتعددة · تحديد الجنس · الوراثة المرتبطة بالجنس · الصفات الوراثية المتأثرة بالجنس · الصفات الوراثية المقصورة على الجنس · الارتباط والعبور · الطفرات · الاختلالات الوراثية عند الإنسان · البصمة الوراثية · الهندسة الوراثية · الاستشارة الوراثية · الدورات البيوجيوكيميائية · عوامل توازن النظام البيئي الطبيعي واستقراره، وعوامل اختلاله · الموارد الطبيعية الدائمة · الموارد الطبيعية المتجددة · الموارد الطبيعية غير المتجددة

Numbered section headings inside a chapter get `### `. The 51 lesson titles from the book's contents are ordinary `### ` candidates when printed as headings. Do not invent a heading for a page that has none, and do not promote a bold run-in label to a heading.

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

## Independence

When your caller says the read is independent (an audit read, a benchmark run, or an adjudication), you must not open any earlier transcription of the page — not `pages-md/<N>.md`, not `pages-md-audit/`, not `gold/`, not `textbook.md`. Reading them turns a measurement into a copy. The image and this contract are your only inputs.

## When you finish

Reply with ONE line only: `done <first>-<last>, <count> files, illegible: <page list or "none">, printed-errors: <page: what, or "none">`. Do not paste any transcribed text back. It all lives in the files.

## Observed in this book (do not repair)

Each line names a real case a transcriber once "fixed". Transcribe these exactly as printed.

<!-- observed:begin -->
- Figure labels are the printed letters and words only. A diagram of a genetic cross carries bare letters (G, W, g, w); never expand them into phrases such as 'كروماتيدا الصبغي الأول: G ، W' or add positional gloss like '(تحت نقطة التصالب)' — that is interpretation, not transcription.
- When a caption is printed under a figure, emit it as a bold line directly after the image reference and before the label list, as the contract's example shows — do not move it below the labels to match the printed position.
- Captions in this book can carry doubled punctuation (page 188 prints 'الشكل (20): :ظاهرة'). Reproduce both colons; do not tidy punctuation.
- The book drops letters in some words (كرماتيدتين for كروماتيدتين, الامشاج for الأمشاج). Keep them as printed; do not restore the missing letter or hamza.
- Small labels printed inside a diagram at reduced size are often unreadable even at native crop density. Write [غير مقروء] for them rather than filling them in from what the biology implies.
- A multi-line Arabic label inside a figure is one label, not one bullet per printed line — join the wrapped lines.
- Section openers printed as standalone lines in blue bold type, such as 'ثانياً: التبرعم Budding', are numbered section headings: mark them ### rather than bold.
- Keep the book's harakat on shadda exactly as printed (ويكوِّن with kasra, البيئيَّة and فتتكوَّن with fatha). Do not drop or swap the vowel that sits on the shadda.
- Numbered sub-method lines such as '2. بالرايزوم Rhizome' are printed on their own line in larger blue bold type. They are numbered section headings and take '### ', not a bold line.
- Numbered method lines such as '3. بالكورمة Corm' and '4. بالبصلة Bulb' are printed in coloured bold on their own line. They are numbered section headings, so mark them '### ', not bold.
- Some figures (e.g. figure 9 on page 20) print an empty '( )' panel marker and leader lines that end without label text. Write the '( )' as a label bullet. Do not fill in أ/ب or label words from the caption, and do not mark the bare leader lines [غير مقروء], because nothing is printed there.
- Numbered sub-method headings printed in larger blue type on their own line (e.g. '2. بالترقيد Layering' on page 26) are section headings: mark them ### and keep the English term inline after the Arabic, as printed.
- The book prints full diacritics on some words in activity boxes (هلاَّ, خُضرِيًّا) and puts a space before ؟; reproduce the diacritics and the space as printed.
- Section numbers (e.g. 2.5, 2.6), exercise numbers (تدريب (5)) and list numbers are printed in Latin digits in this book; only the page-number mark uses Arabic-Indic digits. Do not convert them to ٢.٥ or (٥).
- Page 43 prints 'proglottid Gravid' (in that word order) jammed against الحامل with a space before the full stop ('الحاملproglottid Gravid .'); keep the spacing and word order as printed.
- Page 43 body text says (الشكل 20) directly above the figure captioned الشكل (21); do not renumber either one.
- Page 47 (taenia life-cycle figure): the larvae label is printed 'يرقات مُعلقة في البُراز' — with ع, not 'مغلفة', and ending in البُراز, not 'العشب'; do not substitute the biologically expected wording.
- Hand-lettered figure labels in this book are often unfamiliar compounds (page 52 prints الغدة followed by a single word like الجاركلوية). Never expand such a word into a textbook phrase like 'الغدة المجاورة الكلوية', and never swap in the familiar term (الحويصلة المنوية) when the label prints something else (المرسلة ...).
- Lettered sub-labels on their own line, such as 'أ) جهاز التناسل في ذكر الضفدعة:' printed in red bold, are bold lines (**...**), not #### headings. Only chapter titles (##) and numbered sections (###) are headings.
- Section numbers print as Latin digits that look reversed in the RTL line (page 52 shows '9 .2' left to right). Read them right to left as chapter.section (2.9). Do not copy the left-to-right glyph order.
- A figure label that wraps over two printed lines (page 56: 'مرفق الطرف الأمامي يشق طريقه' / 'خلال الفتحة الخيشومية') is one bullet in that figure's label list. Do not take it out of the list and write it as prose above the caption.
- Figure 30 (page 60, flower structure) prints 12 labels in a degraded dotless typeface; only متاع and العنق are readable. Do not fill the rest from biology (السداة، المتك، الخيط، الميسم، القلم، المبيض، السبلة، التويج، التخت) — write [غير مقروء] for each, one bullet per printed label.
- Page 62, figure (32): the connective-tissue label is printed 'انسيج ضام' with a leading alif; keep 'انسيج', do not correct it to 'نسيج'.
- Imperative verbs opening exercise items (اكتب، اذكر) carry a mark over the initial alef that the page render cannot resolve as damma alone (اُكتب) or hamza with damma (أُكتب); read it from a native-density crop and transcribe exactly what is drawn, without normalising to either form.
- Short red bold sub-topic labels ending in a colon (e.g. 'تركيب البذرة :' on page 85) are not chapter titles. Write them as a bold line (**...**), never as '## ', and keep the printed space and colon.
- Topic labels printed in bold blue and ending in a colon (e.g. 'أنواع المواد الغذائية المخزونة في البذرة :' and 'أولاً : الكربوهيدرات :') are not chapter titles. Do not mark them '## '; write them as bold lines.
- The book writes 'للزوبان' with ز instead of 'للذوبان'. Keep it as printed.
- Ordinal run-in labels printed in red bold at body-text size (أولاً : / ثانياً : / ثالثاً : ...) are not chapter titles: write them as a bold line (**ثانياً : الدهون :**), never as ## and never as a composed heading.
- The book prints الهيدورجين, والأوزون (النتروجين), الجزير and فيعملها (run together) on page 87 — keep them as printed.
- Lettered section lines printed in red bold, such as 'د) انتشار البذور والثمار' on page 88, are section headings: mark them ###, never ##. ## is only for the contract's 22 chapter titles.
- An unnumbered black line where only the Arabic term is bold, followed by a boxed definition (e.g. 'انتشار البذور Dispersal of seeds' on page 88), is a term label, not a heading. Write it as '**انتشار البذور** Dispersal of seeds'.
- Figure (48) on page 88 prints empty '( )' panel markers, like figure 9 on page 20. Write each one as a '( )' label bullet and do not add أ/ب. A leader line that runs into a label is not a letter: the label is 'العرق الأوسط', not 'للعرق الأوسط'.
- A coloured bold line standing alone that opens a numbered subsection (e.g. 'ثانياً: الانتشار بالرياح Dispersal by Wind') is a section heading — mark it ###, not a bold line.
- The caption of صورة (49) prints 'انتثارها' (with ث), while the body uses 'الانتشار' — keep the caption's 'انتثارها'; do not harmonise it with the body.
- Enzyme equations in this book use single-headed arrows (←) with the enzyme name printed above the arrow; write ← and never ⇌, which would claim a reversible reaction the print does not draw.
- Red unnumbered section headings inside a chapter (e.g. 'أنواع الإنبات') are ### — ## is reserved for the 22 chapter titles listed in this contract.
- One printed caption over several panels is ONE figure: page 94 prints panels (د) and (هـ) under a single caption 'الشكل (50)'; emit one image reference whose alt text is that caption, then the bold caption line, then each panel letter as a bold line followed by its labels — never one image reference per panel with the panel letter as its caption.
- The coleoptile label in this book is printed غمد الريشة, not عقد الريشة.
- Page 95 panel (د) prints the label 'سويقة فوق فلقه' in its short form (فلقه, not فلقية), unlike panel (ج) on the same page, which prints 'سويقة فوق فلقية'. Keep each one as printed.
- The book prints a space before some commas and closing brackets ('(الولادة) ،', 'التبيعة )') and sometimes runs words together ('كماينشق'). Keep the spacing as printed.
- Unnumbered bold coloured labels that end in a colon and sit on their own line above a paragraph (page 125 'إفراز الحليب :') are bold labels, not headings: write them as **label :** with the printed space before the colon, not as ###.
- Quranic verses are printed in an Uthmani mushaf font (ٱ with hamzat-wasl, open sukun ۡ, dagger alif ٰ, open tanween ٖ ٗ); transcribe them in that orthography, not in simplified modern diacritics.
- The book prints a space before ؟ and before : (e.g. 'المرأة ؟', 'سورة القيامة :') and writes shadda with its vowel (أنَّ، فإنَّ، أمَّا); keep both as printed.
- An inline verse quoted inside running prose is enclosed in plain round parentheses ( ... ) on the page, not in ornate ﴿ ﴾ brackets; only the verse number keeps its ornate marker.
- The book prints Quranic verses in Uthmani script (ٱ wasla, ۥ small waw, ٰ dagger alif, ٓ madda) with the verse-number medallion inside the closing ﴾ — transcribe that spelling as printed, do not turn it into standard spelling, and keep the number inside the brackets.
- Bold run-in labels preceded by a printed bullet dot (e.g. • طرق العدوى) are written as '- **label**', not as headings and not without the bullet.
- Count the dotted blanks in fill-in exercises (the number of 'و'-joined groups) exactly as printed; do not add an extra blank.
- Unit opener pages (e.g. 'الوحدة الثانية' followed by a large title such as 'الوراثة' and an English subtitle) carry no printed caption on their decorative diagram; the alt text is 'شكل', never a composed description such as 'رسم توضيحي لوراثة الصبغيات الجنسية'.
- Contents-table pages that continue a table from the previous page print no header row; do not compose one (such as 'الموضوع | الصفحة'). Leave the Markdown header row empty and start with the first printed row.
- Figure (3) on page 144 (Mendel's seven pea crosses) is drawn in ruled cells, but it is a cross figure, not a table. Transcribe it as a label list, row by row and right to left, with the printed × kept in each bullet (e.g. 'أحمر × أبيض' followed by the result label 'أحمر'). Never invent column headers such as 'العمود الأيمن'.
- Inheritance flow charts drawn inside a shaded box (for example Figure 6 on PDF page 150: P → gametes → F1 → F2 with arrows) are figures, not tables. Do not build a Markdown table with header words such as النسبة / الطراز الوراثي / الطراز المظهري that the print does not carry. List the printed labels.
- Phenotype labels under F2 genotypes are not uniform. Page 150 prints 'أحمر نقي' under 1 RR, without الأزهار, while its neighbours read 'أحمر الأزهار خليط' and 'أبيض الأزهار نقي'. Do not add الأزهار to make them match.
- A question box with sub-parts أ/ and ب/ restarts its numbering at 1 under each sub-part (page 190). Put the sub-part label on its own paragraph with blank lines around it so Markdown does not keep counting from the earlier list (3., 4.).
- Page 196 (printed 188) prints 'الكروماتيدتان غير الشقيقة شكل صليب' with the adjective 'الشقيقة', which does not agree in number with its noun. Transcribe 'الشقيقة' as printed; do not change it to 'الشقيقتان'.
- The book sometimes runs two words together and drops letters at the join (page 200 prints 'تصنعلخلية' for 'تصنعه الخلية'). Keep the fused form as printed; do not split it or restore the letters.
- Plain inline Latin formulas with no super/subscripts, such as '(2n= 4x)', stay plain text. Do not wrap them in $...$.
- Ordinal-numbered section lines (أولاً، ثانياً، ثالثاً، رابعاً ...) printed on their own line in the heavy display font are numbered section headings and take '### '. Lettered sub-lines such as 'أ) الإدارة غير الرشيدة للغابات', printed in the smaller body-bold weight, stay as bold lines.
- The book sometimes prints diacritics in body text, such as a damma in 'مُجتمعات' and a shadda in 'تكوّن' and 'إنّ'. Keep them as printed; do not strip them.
- Ordinal section titles such as 'ثانياً: المراعي الطبيعية' are printed in larger red bold on their own line. They are numbered section headings, so mark them '### ', not bold. The bulleted bold line that follows ('• الإدارة الرشيدة للمراعي الطبيعية') is a run-in sub-label: keep it as bold text and do not promote it to a heading.
- Figure numbers in captions can be printed with reversed digits (page 243 prints 'الصورة (31أ)' where the body and sequence give 13أ). Transcribe the caption number exactly as printed; never reconcile it with the body reference.
- Numbered flower-part lines such as '2. المتاع Pistil' (page 62) are printed on their own line in larger blue type and open a numbered subsection. Mark them '### ' with the English term inline after the Arabic, not as a bold line.
- Page 85 spells the endosperm term two ways in one paragraph: 'والاندوسيبرم' (with ي before ب) on body line 3 and 'والأندوسبيرم' on line 4. Keep each spelling as printed and do not make them match.
- Page 95, panel (د): the stem label's last word is degraded hand lettering. The page render looks like 'فلقه', but the native crop (crops/95.img3.webp) may show a ي tooth before ة ('فلقية'). It is transcribed as 'سويقة فوق [غير مقروء]' until a sharper scan settles it. Do not fill it in from panel (ج), and do not take the earlier 'فلقه' note as confirmed.
- The torn seed-coat label on page 95 panels (أ), (ب) and (ج) is legible at crop density as 'قصرة مُمزقة', with a damma on the first meem. Transcribe it, not [غير مقروء].
- The cover (page 1) prints the calligraphic wordmark 'رواد التميُّز' twice, once above the title lines and once at the right of the bottom band. Transcribe both, with the shadda and damma; the plain text line in the top box prints 'التميز' without them.
- The cover title is stretched with decorative kashida to fill its box; write 'الأحياء' without tatweel.
- The cover (page 2) carries two uncaptioned figures: the round emblem of the المركز القومي, whose ring prints 'المركز القومي للمناهج والبحث التربوي' and 'بخت الرضا', and the framed cover photograph, which has no labels. Give each one the alt text 'شكل', list the emblem's printed words as its labels, and keep the separate line 'بخت الرضا' printed below the emblem.
- The cover title prints a damma on the meem: 'علمُ الأحياء'. Keep it.
- Page 5 (preface) prints the contents-table headers swapped: الصفحة stands over the serial numbers ١، ٢، ٣ and السلسلة over the page numbers ١، ١٢٨، ٢٠٢. Keep both headers where they are printed; do not exchange them.
- In the page 5 contents table the English unit name is printed to the right of the Arabic, so it comes first in the cell ('Reproduction التّكاثُر'). Do not move it after the Arabic.
- The preface title 'توطئة' on page 5 is printed in red display type alone on its line, with no colon. Mark it ###, not bold and not ##.
- Section numbers in the unit contents tables (page 7) follow the same rule as in the body: the glyphs run '9.2', '10.2', '11.2' left to right, but write them as chapter.section (2.9, 2.10, 2.11).
- The contents table on page 7 prints an empty ruled row directly under the header row; keep it as an empty Markdown row.
- The contents table on page 7 prints 9 as the page number of '2. التكاثر الجنسي'; keep the 9 and do not reconcile it with the body.
- Page 8 item ٥ prints a stray second full stop before the verb ('٥. .تُبيِّن'). Keep it.
- Page 8 prints 'تُوضِّح' with kasra in item ٣ but 'تُوضَّح' with fatha in item ٨. Keep each one as printed and do not make them match.
- The line 'أهداف الوحدة' on a unit-objectives page is printed alone in the red display font without a colon. It is a section heading: mark it '### ', not bold.
- Numbered objectives with Arabic-Indic numerals (١. ٢. ٣.) need a blank line between items, because Markdown does not recognise them as list markers and would merge them into one paragraph.
- Page 9 prints two kasras so far below their words that they look like a fatha over the next line: they belong to 'مِمَّا' and 'بيئِيَّة' in item 3. Do not write them as 'جدَيدة' or 'منَ', and do not drop them.
- The centred red title 'التكاثُر في الكائنات الحيَّة' with 'Reproduction in Living Organisms' under it (page 9) is a heading but not one of the 22 chapter titles: write it as one ### line with the English inline after the Arabic, not as bold lines and not as ##.
- Section numbers print with uneven spaces around the dot (page 11 shows '1 . 2', '1. 3' and '1 . 4'). Write them closed up as chapter.section (1.2, 1.3, 1.4); the spacing is typesetting, not content.
- Page 13, second-to-last body line, prints 'التكاثُر' with a damma on the ث ('لهذا النوع من التكاثُر عندما'), while the first line of the same paragraph prints 'التكاثر' without it. Keep each one as printed.
- Figure (2) on page 13 prints the panel numbers 1 to 5 in Latin digits under its five cells. They are printed labels and belong in the label list.
- Stage numbers printed inside a figure (page 14, figure (3): red 1, 2, 3, 4 beside the hydra drawings) are labels: give each one its own bullet, in Latin digits as printed.
- Page 14 prints 'مكونة' without a shadda, and the figure (3) labels 'بُرعُم' and 'الأُم' with their dammas. Add no diacritic the print lacks and drop none it shows.
- Page 15 prints 'الكائن الحيِّ' with a kasra on the shadda, although the phrase is the subject of the verb; keep the kasra, do not drop it or change it to a damma.
- Figure (5) on page 15 prints 'تمزق' without a shadda, next to 'تشكّل' with one; do not add a shadda to 'تمزق'. The arrows inside the figure that point at the spores and the spore case carry no label text, so do not write labels or [غير مقروء] for them.
- Page 17 prints 'Natural Vegetative Reprodution' (without the c) in the red heading 'أ)التكاثر الخضري الطبيعي', with no space after the bracket, while the blue heading above it prints 'Vegetative Reproduction' correctly. Keep each one as printed.
- Page 18, figure (7 ب): the caption prints the plural 'سوق نبات الفراولة الجارية'; do not change it to 'ساق' to match the caption of figure (7 أ) or the body text.
- Page 19, figure (7 ج): the upper-left label is cut by the figure's left edge on both lines. Write it as one bullet, 'وريقا[غير مقروء] ورقة [غير مقروء]'; do not complete it to 'وريقات ورقة مركبة'.
- Page 19 prints 'الكنَّا' with shadda and fatha on the ن and no mark on the ك, in the body and in the caption of figure (8).
- Page 19 prints 'بالريزومات' (no alif after ر) in the same paragraph as 'الرايزوم'; keep both spellings.
- Lines are set tightly, so a tanween from the line below can touch the foot of a word above it. On page 19 the mark under 'كل' in 'وتحمل كل عقدة' belongs to 'وجذوراً' on the next line; check a crop before writing a kasratan.
- Figure 9 on page 20 has a second empty '()' marker over the roots of the left-hand corm. It shows only in the native crops (crops/20.whole0.webp, crops/20.tile1.webp), not in the page render, and both reads missed it; the page currently lists only the top-right '( )'.
- Page 21 activity box prints the short word 'أُص' (في أُص أو في التُربة); keep it as printed, do not expand it to 'أصيص' and do not mark it [غير مقروء].
- Page 21 body text runs 'إكثارالنبات' together with no space; keep it joined as printed.
- Page 22: the two-stroke mark above 'درنات' in the last body line is the kasratan of 'موازٍ' on the line above. Write 'درنات' without a vowel mark, and check the line above before giving a word a stray mark.
- Figure (11) on page 22 prints a bare 'أ' without brackets, an empty '( )' panel marker and three leader arrows with no label text. Write 'أ' and '( )' as label bullets; do not add ب or invent labels for the bare arrows.
- Page 26, activity box: crops/26.tile1.webp shows the word printed as 'خُضرِيَّاً' (shadda with fatha on the ي, tanween on the alif), while both reads and the earlier contract line have 'خُضرِيًّا'. The page was not changed, because the two reads agree there and it is not a hunk.
- Lettered red sub-items under a blue numbered heading (page 28 'أ. التطعيم بالقلم Bar Grafting' under '3. بالتطعيم Grafting', and its sibling 'ب.' on page 29) are bold lines (**...**), not ###; keep the English term inside the bold line.
- Red lettered lines that sit under a blue numbered heading, such as 'أ. التطعيم بالقلم Bar Grafting' (page 28) and 'ب. التطعيم بالبرعم أو العين Bud Grafting' (page 29) under '3. بالتطعيم Grafting', are sub-labels: write them as bold lines (**...**), not ###. The page 88 case (د) انتشار البذور والثمار) is ### because that red line is itself the parent of blue numbered sections.
- Lettered section lines in red heavy display type with no closing colon, such as 'ج. التطعيم باللصق Approach Grafting' on page 30, are section headings: mark them ### and keep the English term inline after the Arabic.
- Panel markers printed under a figure, such as '(أ)' and '(ب)' on page 30, go in that figure's label list, one bullet each, not on a prose line after the list.
- Page 32 prints 'أشجارالخوخ' and 'غيرالجنسي' with no space between the words, and 'التكاثُر' with a damma on the ث in the exercise box; keep all three as printed.
- An unnumbered blue display-font line with no colon that opens a list (e.g. 'فوائد التطعيم' on page 32) is a section heading: mark it ###, not a bold line. The exercise label 'تدريب (4)' stays a bold line.
- The standalone red line 'أسئلة تقويم ذاتي' above a question box is a section heading: mark it ###, not a bold line.
- When a chapter title is printed with a number (page 33 prints '2. التكاثر الجنسي Sexual Reproduction'), keep the number and the English term in the ## heading.
- An English gloss stays exactly where it is printed in the sentence: page 33 prints 'العدد الجسدي Somatic number للصبغيات (2n)'; do not move the gloss after للصبغيات.
- Figure (18) on page 36 prints its labels sideways. The label 'قناة ال' is cut off by the figure's lower edge: write 'قناة ال' as printed, do not complete it to 'قناة الاقتران', and do not add [غير مقروء], because the rest is not printed.
- Figure (18) on page 36 also carries a faint sideways English line, legible in crops/36.img1.webp: '(a) Adjacent cells develop protuberances. Cell contents shrink and round off.' Transcribe it as one label.
- Page 42, figure (20): the lowest label on the worm drawing is printed 'قطع حبلى', not 'قطع خصبة'; do not substitute the other term.
- Page 42 prints 'Proglottidsجديدة' with no space between the English and the Arabic word, and items 2 to 6 in the left column of table (1) have no space after the number's point ('٢.الرأس'); keep both as printed.
- Page 47, larvae label: the earlier note giving 'مُعلقة' is disputed, because the crops can also be read as 'مُغلفة'. Settle it from a tighter crop of that word; the last word, 'البُراز', is confirmed.
- Page 48 prints 'أولاً: أعضاء التناسل في ذكر الحشرات' on its own line in the heavy red display font, the same face as the 2.8 heading. It is a section heading, so mark it ###, not a bold line.
- Page 48 prints 'إلاّ' with a shadda only and 'أولاً' with tanween only. Do not add a fatha to the first or a shadda to the second.
- Page 51, figure (26): the small handwritten digits 1 to 13 above the larva's segments are printed labels; list each one as a bullet, and keep 'مكان الفتحة التنفسية الخلفية' as one bullet because it is a single label wrapped over two lines.
- Final ي and ى do not follow standard spelling in this book: page 52 prints 'الجنسى' without dots in the heading, and 'أقوي' and 'تسمي' with dots in the body. Check the dots in a native-density crop and keep what is printed.
- Page 53 body text prints 'تسمي قناة المبيض' and 'يسمي كيس المبيض' with a dotted final ya; keep تسمي and يسمي, do not change them to تسمى and يسمى.
- Page 53, figure (28): the gland label is printed 'الغدة الجاركلوية', as on page 52; do not expand it to 'الغدة المجاورة الكلوية'.
- Page 53, figure (28): the hand-lettered word at the fourth leader line has no ta marbuta (not 'البيضة'), but the crops do not settle whether it is 'المبيض' or 'البيض'. It is transcribed as [غير مقروء] until a sharper scan settles it; do not fill it in from the body text.
- Page 55 prints 'دروة الحياة' (ر before و) in the body; keep 'دروة', do not correct it to 'دورة'.
- Page 55 prints four drawings, each with its own numbered caption '(1):' to '(4):', and no 'الشكل (29)' caption. Emit one image reference per numbered caption and never compose a figure-29 caption from the body reference.
- Two figure labels printed side by side on one line, each with its own arrow (page 55 'ممص' and 'غمد الأنف', 'الإست' and 'الفتحة الخيشومية'), are two bullets; do not join them.
- Page 56, captions (5) and (6): the drawing below cuts off the bottom of the last letter of 'الخلفي' and 'الأمامي', so no dots show. Write ي, not ى; the same typeface prints the dots on 'الذي' in caption (8).
- Page 56, caption (8) prints 'يدلل عليه' with two lams; do not shorten it to 'يدل عليه'.
- Page 61 prints 'المتك :Anther' with the colon between the Arabic and English terms, while the item above it prints 'الخيط Filament:' with the colon after the English. Keep each colon where it is printed, and do not drop the English term.
- Page 63, exercise (9) table: the last two cells of column (ب) print 'أوراق زهرية' and 'خلية مذكرة خضراء', and the last cell of column (أ) is empty. Do not move 'خضراء' up to 'أوراق زهرية' and do not fill the empty cell.
- Page 63 prints 'اخصابها' without a hamza on line 1 and 'الإخصاب' with one on line 2. Keep each spelling as printed.
- The numbered flower-type lines, such as '1. زهرة سفلية (زهرة مرتفعة المبيض)' on page 63, are printed in black on their own line, not in blue. They are still numbered section headings, so mark them '### '.
- The flower-type items on pages 63-64 ('1. زهرة سفلية', '2. زهرة علوية', '3. زهرة محيطية') are printed in black at body-text size, not in larger coloured type, so they are not ### headings. Write items 1 and 2 as bold lines and item 3, which is printed in regular weight, as plain text.
- Figure (33) on page 64 prints the panel labels أ ـ زهرة علوية, ب ـ زهرة محيطية and جـ ـ زهرة سفلية, which do not match the body references (33 ب for زهرة علوية, 33 ج for زهرة محيطية). Keep both as printed; do not reorder the panel letters or change the references.
- Page 65 exercise items open with 'اُكتب' and 'اُذكر': at crop density the initial alef carries a damma alone, with no hamza. Transcribe اُ, not أُ, and do not mark these words [غير مقروء].
- Page 67 letters the inflorescence list ج، د، هـ and then 'غ.' for الهامة Capitulum, where the sequence would give و. Keep 'غ.' as printed.
- Some bold Arabic terms are printed jammed against their English gloss with no space (page 67: 'السنبلة البسيطةSimple Spike', 'الهامةCapitulum'), while neighbours on the same page have the space ('النورة الخيمية Umbel'). Keep each one as printed.
- Lettered lines such as 'ب. النورة ثنائية الشعبة Dichasium:' and 'ج. النورة عديدة الشعب Multichasium' (page 69), printed alone on their line in the large blue display face, are section headings: mark them ###. The ب line prints a final colon and the ج line prints none; do not add one. The run-in 'أ. النورة وحيدة الشعبة Monochasium:' on page 68 is body text, not a heading.
- Page 70 runs three words together, 'فيالخليةالأُم', with a damma on the hamza. Keep the fused form and the damma; do not split it and do not insert a zero-width character.
- Ordinal section lines printed in black in the heavy display font on their own line (page 70 'أولاً: تكوين الأمشاج المذكرة (حبوب اللقاح) Pollen Grains Formation') take '### ', with the wrapped English term joined onto the same line.
- Page 71 prints 'خلييتين' with a doubled ي; keep it, do not correct it to 'خليتين'.
- Page 71 body text calls النواة المولدة large and النواة الخُضرية small, while figure (38) points the labels the other way round; transcribe both as printed and do not reconcile them.
- Page 71 last body line prints 'تحتوي' before 'كل منها'; keep that word order. The vowel on the shadda of 'كل' (damma or dammatan) is still open and needs a tighter crop, so the word is marked [غير مقروء] until then.
- Page 72 spells the endosperm term two ways: 'الاندوسيبرم' (no hamza, ي before ب) in numbered item 2 and 'الأندوسبيرم' in the label of figure (39). Keep each spelling as printed and do not make them match.
- Page 73 prints '1. التلقيح الذاتي Self – pollination' in plain black body type, while its sibling '2. التلقيح الخلطي Cross – pollination' is in red display type. Only the coloured display line takes '### '; keep item 1 as a plain numbered line and do not promote it to match.
- Page 73 prints 'خنثي' with a dotted final ya, 'التبايُن' with ya (not hamza), and 'تُحْملَ' with the fatha on the final lam. Keep all three as printed.
- Numbered section lines printed with a bracket, such as '2) التلقيح بوساطة الحشرات Pollination by Insects' (page 75), are blue display type on their own line: mark them '### ' and write the number before the bracket ('2)'), never '(2', which copies the left-to-right glyph order.
- Page 77, figure (41 ب): all 15 labels are legible at crop density. The nucellus label is printed 'النيوسيلة' (with ي after س), and the lowest left label is 'جدار المبيض', not 'جدار البويضة'.
- Page 77 prints 'احدي' for إحدى in 'تتحد احدي نواتي الخليتين'; keep it without the hamza and with the final ي.
- Page 78 prints reaction arrows with one label above and another below (إخصاب above and انقسام فتيلي below; انقسام فتيلي above and تمايز خلايا below). Transcribe both labels and keep the arrow pointing left (←); do not drop the lower label.
- Page 78 spells the endosperm term 'الأندوسبيرم' in the figure (42) label and 'الاندوسيبرم' in body item 5. Keep each spelling as printed.
- Page 79 spells the endosperm term two ways: 'الاندوسيبرم' (with ال) and 'اندوسيبرمياً' have ي before ب, while 'اندوسبيرم' and 'اندوسبيرمية' (without ال) have ب before ي. Keep each one as printed and do not make them match.
- Page 79 prints 'االطاقم' with a doubled alef. Keep it as printed.
- The reaction arrows in the green box on page 79 point left, with labels above and below the arrow. Write ← with the labels over and under it, never →, and do not join the two labels with a slash that is not printed.
- Page 80, exercise (21): the print gives the wrapped second line of an item its own number (2 'يتم التلقيح ... ذات' then 3 'المتوك المدلاة.', and 5 'الخلايا البوغية ... أحادية' then 6 'الطاقم الصبغي.'). Keep all seven numbers as printed; do not merge the split sentences or renumber.
- Numbered section lines printed in large red type with the bracket after the number, such as '4) الثمار Fruits' on page 80, are section headings: mark them '### ' and write the number before the bracket ('4)'), never '(4'.
- Line spacing in body text is tight, so a fathatan from the line below can look like a kasratan under a word on the line above (page 80: the marks under 'يتضمن' and 'تحول' belong to 'دوراً' and 'مهماً'). Check the letter directly beneath in a crop before writing a kasratan.
- Lettered section lines printed in the large blue display face on their own line with no closing colon, such as 'أ) تركيب الثمرة' on page 81, are section headings: mark them ###, not a bold line.
- Page 82 prints 'ب) أنواع الثمار' on its own line in the heavy blue display font with no colon: it is a lettered section heading and takes '### ', like 'د)' on page 88, not a bold line.
- Page 82 refers to the apple figure as (الشكل 54) in the false-fruits item and as (الشكل 45) in the last line, while the caption is الشكل (54). Keep 45 as printed in the last line.
- Page 82 prints 'أخري' with ي in the false-fruits item and 'أخرى' elsewhere, and the figure label 'التخت اللحمية' with a feminine adjective. Keep each as printed.
- Page 84 spells the endosperm term two ways: 'الأندوسبيرم' in list item ج. and 'الاندوسيبرم' (no hamza, ي before ب) twice in the last paragraph. Keep each spelling as printed and do not make them match.
- Page 84 prints 'أكرها إن كانت الإجابة نعم .' in the second bullet. Keep 'أكرها'; do not correct it to 'اذكرها'.
- The blue line 'البذرة Seed:' on page 84 is unnumbered and ends in a colon, so it is a bold line (**البذرة Seed:**), not ###. The red lettered line 'ج) وظائف الثمار' on the same page is a section heading and takes ###.
- The seed-dispersal term on pages 88 and 89 looks like انتثار / الانتثار (with ث) in the native crops (crops/88.tile1.webp, crops/89.tile1.webp), although earlier notes here quote it as انتشار / الانتشار. Read the letter from the crop each time; do not copy the spelling from those notes.
- The seed-dispersal section prints انتثار with ث, not انتشار with ش: the page 89 heading is 'ثانياً: الانتثار بالرياح Dispersal by Wind' and its caption has 'انتثارها'. This replaces the earlier lines that quote the page 89 heading or body as 'الانتشار'. Read this word letter by letter and do not write the more common انتشار.
- Page 92 prints the coleoptile term as 'Cleoptile'; keep that spelling, do not correct it to 'Coleoptile'.
- Page 92 prints the protease label above the second arrow as 'البروتنيز', without a ي between ت and ن; do not write 'البروتينيز'.
- Page 92's lipase label above the third arrow is legible at crop density as 'اللايبيز'; transcribe it, not [غير مقروء].
- Page 94 body text prints the English term after the bracket: 'الجنينية العليا (فوق الفلقية) Epicotyl أكثر'. Do not write 'Epicotyl (فوق الفلقية)'; both transcriptions of the page made that swap.
- Page 94 prints 'للمجموع الخُضري' with a damma on the خ, on the same line as 'التُربة'. Keep both dammas; both transcriptions dropped the one on الخُضري.
- Page 95, panel (د): the stem label is settled as 'سويقة فوق فلقية'. The native crop (crops/95.img3.webp) shows the ي with its two dots and a dotted ة. This replaces both earlier page 95 panel (د) lines, the one giving 'فلقه' and the one asking for [غير مقروء].
- Page 96 prints 'فوق سطحَ التُربة' with a fatha on the ح of سطح. Keep the fatha; do not change it to a kasra or drop it.
- Page 96 prints a panel line '(هـ): بادرة' under the drawing and the figure caption 'الشكل (51): ...' below it. The alt text and first bold line are the figure caption; the panel line is a bold line directly before the labels.
- Page 97, figure (52): the left-hand label is printed 'سويفه جنينية سفلي' (ف with one dot, final ه), while the right-hand label prints 'سويقة جنينية سفلي'. Keep each one as printed.
- Page 97, second figure (onion germination, panels أ and ب): no figure caption is printed on this page, so the alt text is 'شكل'. Do not compose one from the body reference (الشكل 53). Write each panel line in bold, followed by that panel's labels; the soil-surface label is printed once in each panel.
- Page 98 prints 'وعدم اتلافها بالحشرات' with a bare alif in 'اتلافها'; do not add the hamza.
- When each panel of a figure has its own printed caption under it (page 98, '(ج): استطالة الفلقة ...' and '(د): ظهور الريشة ...'), write the full panel caption as a bold line followed by that panel's labels, right panel first; do not merge the labels of both panels into one list.
- The red label 'نشاط' printed above a green activity box is a box label, not a chapter title: write it as **نشاط**, never as '## '.
- Page 99 prints 'حتى وان توافرت' without a hamza on وان. Keep it as printed; do not change it to وإن.
- The blue display-type line 'ثانياً: عوامل بيئية تتمثل في:' on page 99 is a section heading (###) even though it ends in a colon; the black lettered lines under it ('أ/ توافر الماء', 'ب / الأوكسجين', 'ج/ درجة الحرارة', 'د / الضوء') are bold lines, with the spacing around the slash kept as printed.
- Page 103 prints 'االطاقم الصبغي' with a doubled initial alif; keep both alifs, do not correct it to 'الطاقم'.
- Lettered red bold lines that sit under a numbered section heading (page 105: 'أ. الحويصلة المنوية Seminal Vesicle' and 'ب. غدة البروستاتا Prostate Gland' under '(4) الغدد التناسلية ...') are bold lines (**...**) with or without a final colon, not ###. A lettered line takes ### only when it is itself the section that numbered headings sit under, as with 'د) انتشار البذور والثمار' on page 88.
- Page 105 prints 'ج. غدة كوبرCowpers gland' in plain black body type with no space before Cowpers, although its siblings أ and ب are red bold. Keep it as a plain line: no heading, no bold, no added space or apostrophe.
- Page 105 spells the English term 'Urethera'. Keep it as printed; do not correct it to 'Urethra'.
- Page 106: the red heading prints 'الجهاز التاسلي في الأُنثى', without the first ن of التناسلي, while the body and the caption of figure (55) print التناسلي. Keep each one as printed.
- Page 106 prints large numbers with a gap between the digit groups and a stray dot before the number ('مابين .200 000 إلى .400 000'). Keep the gap and the dot; do not write 200000 or 400000.
- Exercise labels such as 'تدريب (14)', printed in red above a question box (page 110), are bold lines (**تدريب (14)**), not ### headings.
- Page 110 prints 'البروجسترون' with no ي after the ت, next to 'التستوستيرون', which has one. Keep each spelling as printed.
- Page 115 (تدريب 15) prints an uncaptioned figure whose labels are digits with broken strokes: 1, 2, 3, 5, 6, 7 and 8 are readable from the crops, but the label at the right end of the upper cervix line is a damaged fragment. Write [غير مقروء] for that one and do not fill in 4 from the number sequence.
- Page 119, figure (59): the label over the dividing cells is printed 'التفلج' (cleavage), not 'التلقيح'; the blastula label is printed 'البلاستيولا' while the body writes 'البلاستولا'. Keep each one as printed.
- Page 120, figure (60): the umbilical-cord label is transcribed '[غير مقروء] السرّي'. Its first word is blurred at crop density, so do not fill it in from biology, and keep the shadda on السرّي.
- Page 120, figure (60): the artery label is printed in the singular, 'شريان', not 'شرايين'.
- The bulleted red label on page 123 reads 'التوائم' with a hamza at crop density (crops/123.tile2.webp). Write '- **التوائم** Twins', not 'التوانم' and not [غير مقروء].
- Page 123 prints 'لإتساع' with a hamza under the alef, next to 'الاتساع' and 'باتساع' without one. Keep each as printed.
- Page 126 (milk composition table) prints some decimals as a bare point without a zero or comma: .٩, .٤ and .٧ have the point at the right of the digit, while ٠٣٠., ١٥٠., ١٢٠., ٠٩٥. and ٠٥٠. have it at the left edge. Keep the point on its printed side and do not rewrite these as ٠,٩ or ٠,٠٣٠.
- Page 126 prints 'أ.كازبين .' with ب and a closing full stop; do not correct it to كازيين or كازين.
- When the header cell over a table's row-number column is printed empty (page 126), leave the Markdown header cell empty; do not add '#' or 'م'.
- Run-in labels that open numbered list items on page 127 (المرض :, غذاء الأم :, الاشعاع :) are printed in ordinary body weight; do not bold them, and keep the printed space before the colon.
- Page 127 prints 'الاشعاع' and 'الاجهاض' without the hamza under the alif; keep them as printed.
- Page 130, item 4 prints 'الجهاز التاسلي' without the first ن, although the label at the top of the page prints 'التناسلي'; keep 'التاسلي' as printed.
- Page 130 prints a small × between the bullet dot and the label 'أسباب العقم عند الرجل'; write it as '- **× أسباب العقم عند الرجل**' and do not drop the ×.
- A kasratan under a final letter can be set so low that it appears to sit on the word in the line below (page 131: the tanween of 'مُعْدٍ' touches 'الاتصالات'). Attach it to the word above; do not drop it and do not write a tanween on the lower word.
- The line 'أسئلة تقويم ذاتي' printed in the large red display font above a question box is an unnumbered section heading: mark it '### ', not bold.
- Lines in the question boxes are set tightly, so a shadda or damma from one line can touch the line above it. On page 135 the mark under the last letter of 'المُسمَّى' (item 3) is the shadda of 'بيِّن' on the next line, not the dots of ي; check a native-density crop before writing ي for ى.
- In uncaptioned chromosome diagrams such as page 136 (الآباء / الأمشاج / الأبناء), write one bullet per printed label, row by row and right to left (44+XY then الأب, before 44+XX then الأم). Do not join a genotype to its name with parentheses, commas or dashes that are not printed.
- The contents table on page 137 prints the dihybrid ratio garbled, as '91:3:3:' left to right with the stray colon next to 'المندلية'. Write it as ':91:3:3' and do not repair it to 9:3:3:1.
- Section numbers in the unit 2 contents table (page 137) follow the chapter.section rule: the glyphs run '2.1', '3.1', '1.6' left to right, but write them as 1.2, 1.3, 6.1. The rule covers section numbers only; leave ratios such as '1:3' in their printed order.
- The contents-table title 'محتويات الوحدة' on page 137 is printed in plain black regular type; write it as a plain line, not as a heading.
- Page 139 (unit objectives): the kasra that belongs to a shadda is drawn so low that it touches the line below and looks like a fatha there. Read it with the word above it (تُعرِّف، تُحدِّد، تُبيِّن), and do not write it as a fatha on the word below (تشرَح، الاختلالاتَ، المسائلَ).
- The unit-objectives title 'أهداف الوحدة' is printed alone on its line in red display type with no colon: mark it ###, not bold.
- Page 139 prints 'إنعزال' with a hamza under the alif, and 'الطالب،بعد' with no space after the comma. Keep both as printed.
- The shaded table of Mendel's seven traits on page 141 prints no header row; leave the Markdown header cells empty and never compose one such as 'الصفة | حالاتها'.
- Page 141 numbers its list items in Latin digits (2. to 5.) but the rows of its shaded table in Arabic-Indic digits (١. to ٧.); keep each set as printed.
- Page 141 prints 'أزهاره خنثي' with a dotted final ya; do not correct it to 'خنثى'.
- When a printed line inside a list item starts with a dash (page 141 '– لذا يمكن تلقيحه'), write the en dash '–', not a hyphen, because a line-initial '- ' turns into a nested bullet in Markdown.
- Lines are set tightly, so the fathatan of a word on the next line can look like a kasratan under the word above it (page 143: the mark under قرون belongs to تقريباً). Check a crop before writing ٍ.
- Page 143, figure (2): the pods read right to left (gg × GG in the first row, GG : Gg : Gg : gg in الجيل الثاني), and the colour words under the الجيل الثاني genotypes carry no parentheses. Do not reverse the order or add parentheses.
- Page 143 prints 'قانون الإنعزال' with a hamza under the alef; keep it, do not change it to 'الانعزال'.
- Page 144 heading 1.1 prints the English term in reversed word order and jammed against the closing bracket: '(قانون الانعزال)segregation of Law'. Keep it as printed; do not change it to 'Law of segregation' and do not add a space.
- Tanween in the body text can be printed raised well above its alef, close to the line above (page 144: 'عاملاً (جيناً) واحداً'). Check a native-density crop before leaving it out.
- Page 145 prints 'بالرمزR' with no space before R but 'بالرمز r' with a space on the same line; keep each spacing as printed.
- Page 145 prints 'Low–case letter' with a long dash; keep the dash and do not change the term to 'Lower-case' or 'Small letter'.
- Page 145 prints 'كان لمعرفة مندل ... تأثيراً واضحاً' and 'وفيما يلي وصفاً مختصراً' with tanween fath; keep the tanween and do not correct the grammar.
- Figure (4) on page 146 is cut off at the bottom by its frame: only the cells أحمر نقي RR, أحمر هجين Rr and أحمر هجين Rr are printed. Do not add the missing fourth cell (rr / أبيض), do not turn the square into a Markdown table, and do not add a heading such as 'Punnett square'.
- Page 146 prints the first sub-item as 'أ /ثلث' (space before the slash, none after) and the second as 'ب/ ثلثا'. Keep each spacing as printed; do not make them match.
- Figure (5) on page 147 (flower-colour flow chart, F1 to F3) is a flat label list, row by row and right to left: print each generation label (such as 'الجيل الثالث ($F_3$):') once, and do not repeat it or the phenotype labels for each branch.
- Page 147, figure (5): the F2 row prints 'نباتات بيضاء الأزهار' first (on the right) and 'نباتات حمراء الأزهار' second, with '(بنسبة 3:1 على التوالي)' under them, while the F3 ratio is printed 1:3. Keep the label order and both ratios as printed; do not swap either to make them match.
- The Punnett square in Figure (7) on page 151 is a ruled, shaded grid, so it is a Markdown table, not a label list. Its rightmost printed column (r / Rr / rr) is Markdown column 1, and the female gametes and ♀ are the last columns. Leave the blank corner empty; do not compose a '♀ \ ♂' cell.
- Page 151 prints 'افراد الجيل الأول' without hamza, 'إنعزال' with hamza, and the imperatives 'أنقل' and 'أقطع' with hamza. Keep each one as printed.
- Page 152 heading 1.2 prints the English term as 'Lawof independent assortment', with Law and of run together; do not insert the space.
- Page 152 item 4 prints 'حرفاً القطعتين' with tanween on the alif; do not correct it to 'حرفا القطعتين'.
- Section numbers in unit two also print reversed: page 152 shows '2.1' left to right before 'قانون مندل الثاني'. Write it as 1.2 (chapter.section).
- Punnett squares printed as ruled grids (page 153, figure 8) are real tables with two header rows: 'أمشاج الأب' spans the gamete columns and 'أمشاج الأم' is the leftmost printed column. Keep both printed header rows; never merge them into a composed cell such as 'أمشاج الأم \ أمشاج الأب'.
- Page 154 prints genotypes in an inconsistent letter order (TTRR and TTRr, but RRtT, rRtT, rrTT, rrtT, RRtt, rRtt). Copy each one exactly as printed, left to right; do not rewrite them as TtRR, TtRr, TTrr, Ttrr, ttRR or ttRr.
- The genotype-count lines on page 154 print a purity word in brackets after BOTH traits (e.g. 'طويلة الساق (خليطة) حمراء الأزهار (نقية)'). Transcribe both brackets on every line; do not merge them into one.
- When a new list restarts at 1 straight after another numbered list (page 154, after 'كما يتضح أيضاً أن:'), put the lead-in clause on its own paragraph with blank lines around it and keep the printed numbers, so Markdown does not renumber the items 3, 4, 5, 6.
- Page 156, figure (9): the labels are printed without hamza and with an undotted final ya (البديل الاول, البديل الثانى, الاختزالى 1, الاستوائى الثانى, الامشاج), and one has a doubled alif: 'الطور االاستوائى الاول'. Keep them as printed.
- Page 156, note box: the print has 'صبغي مخلتف' (lam before ta) and 'نفس الصبغى' (undotted final letter), while 'صبغي' and 'مختلفة' in the same box are spelled normally. Keep each one as printed.
- In meiosis figures such as figure (9) on page 156, every cell prints its own allele labels. Write one bullet per printed label, repeats included; do not merge cells, join pairs with a slash (RR/YY) or attach them to a stage name with a colon.
- Page 157: the heading 'التلقيح الاختباري Test Cross' shows its section number as '3.1' from left to right; it is section 1.3 under the right-to-left rule for section numbers.
- Spacing before % is not uniform: page 157 prints '50%' without a space and '100 %' with one. Keep each as printed.
- Page 158 prints 'فان ناتج التهجين' without a hamza, although 'إذا' on the line above has one. Keep 'فان'; do not change it to 'فإن'.
- Page 158 draws two uncaptioned crosses with a numbered paragraph between them. Each one is its own figure: write ![شكل] and a label list for each, keep the printed capital X (not ×), and list the labels right to left, so the F1 row of the second cross is 'tt : Tt'.
- The section heading on page 158 shows '4.1' from left to right beside 'التلقيح الرجعي Back Cross'. Under the right-to-left rule for section numbers, write it as 1.4.
- Page 162 item 3 prints 'نواة المشيج (المشيج)' with the same Arabic word repeated inside the brackets; keep it and do not replace it with an English gloss such as Gamete.
- Page 162 spells the fruit-fly name 'الدروسفيلا', without a waw after the س; do not change it to 'الدروسوفيلا'.
- The line 'أسئلة تقويم ذاتي' in large red display type above a question box is a section heading wherever it appears (pages 135, 164): mark it '### ', not bold.
- In the yellow question boxes (page 164) a kasra is printed well below its letter and can touch the line underneath, where it looks like a fatha. Check whether a stroke belongs to the line above (وضِّح, بيِّن, عدِّد) before writing a fatha on the lower line.
- Page 164 prints 'الآف الجينات' (not آلاف) and 'فان الخلية' without a hamza; keep both as printed.
- Page 165 prints 'باخري', 'الجيل الاول' and 'والبعض الاخر' without hamza or madda, while 'الجيل الأول' two lines earlier carries its hamza. Keep each spelling as printed and do not make them match.
- Page 166, figure (10): the second-generation genotypes are printed 'ww1 : 2Ww : WW1', with the 1 after the letters. Keep that form; do not rewrite them as 1ww and 1WW.
- Page 166, figure (10): the third-generation row prints an extra أبيض and an extra أحمر outside the ratio '1أبيض : 2 وردي :1 أحمر'. Keep both outer labels.
- The tanween of a word can sit so high that it touches the line above. On page 166 the mark under 'يسود' belongs to 'كلاً' on the next line; do not write it as a kasra on 'يسود'.
- Page 168 blood-group table: the offspring cells print the group letter first (rightmost), usually run into the Arabic ('Oجميع الفصائل', 'Bجميع الفصائل', 'ABجميع الفصائل'), and only the A x O row has a space ('A جميع الفصائل'). Keep that order and spacing; do not rewrite it as 'جميع الفصائل O'.
- In the blood-group cross table (pages 168-169) the cross sign is the letter x, never ×. Keep it as plain x outside the math runs ('$I^A i$ x $I^A I^B$'), do not write \times.
- Page 169, table row 'AB x B' with offspring '1AB: 1A : 2B', prints the x after both genotypes ('$I^A I^B$ $I^B i$ x'). Do not move it between them.
- Page 169 prints 'Bجميع الفصائل' with the B to the right of the Arabic and no space. Write the B first; do not move it after الفصائل.
- Page 169, exercise (2), prints 'إمرأة' and 'طراز الدم BA'. Do not change them to 'امرأة' or 'AB'.
- Exercise labels printed in red bold on their own line, such as 'تدريب (2) :' on page 169, are bold lines (**تدريب (2) :**), not ### headings.
- Page 170, figure (11): the second-generation row prints the 2 twice, before طوبي and again after R1R2 ('1أبيض $R_2R_2$ : 2طوبي $R_1R_2$ 2 : 1أحمر $R_1R_1$'). Keep both, and read the row right to left starting from أبيض.
- Page 170 prints 'الكلورووفيل' with two waws. Keep it; do not correct it to 'الكلوروفيل'.
- Page 170, figure (11): the parents row prints 'احمر' without hamza, while the second-generation row prints 'أحمر'. Keep each one as printed.
- Punnett grids such as the one on page 171 are ruled tables whose heading أمشاج الأب is a merged cell inside the grid. Keep it as the first table row, with an empty cell for the merged column; do not lift it out as a bold line above the table.
- Page 171 writes the mixed genotype as 'yY' in the body and table but 'Yy' in figure (21). Keep each as printed.
- Page 171 prints 'اجتماع جينا الفراء الأصفر' and 'للأباء'; keep both as printed.
- Figure (21) on page 171 prints its labels without hamza or madda (الاباء، اصفر، الاول) and 'رمادى' with a dotless ى, but 'أصفر' with a hamza beside ميت. Keep each as printed, and do not add '(من الأم)' or '(من الأب)' to the gametes.
- Page 172's Punnett table prints the mother's second gamete as 'y', although the cross is Cc × Cc; keep 'y', do not change it to 'c'.
- In ruled Punnett tables with a merged 'أمشاج الأب' cell over the gamete columns, keep that cell in the Markdown table's header row with an empty cell for the merged column, and put the gamete letters in the next row; do not lift it out as a bold line above the table.
- Section numbers are read right to left as chapter.section even when printed without a space: page 172 shows '2.3' left to right, which is written 3.2.
- Page 174, item 5 prints the gamete ratio with both colons together: '1AB : : 1Ab' followed by '1aB:1ab'. Do not move a colon to make a regular ratio.
- Page 174, item 6 prints 'تهحين' with an undotted ح. Do not correct it to 'تهجين'.
- In ruled Punnett-square tables, such as page 174, a printed header like 'أمشاج الأب' inside the grid belongs in the table's first row, with empty cells where the print has empty cells, not in a bold line above the table. Write each cell as genotype then colour, without adding parentheses.
- Page 175 prints the endosperm term as 'الاندوسيبرم' / 'للأندوسيبرم' (ي before ب) everywhere except 'ذات اندوسبيرم أصفر' on body line 8, which has ب before ي. Keep each spelling as printed.
- Page 175 item 1 prints 'أحد الجينين السائدتين' (with ت), while item ج prints 'الجينين السائدين'. Keep both as printed.
- Ratios are written with their digits in the left-to-right order drawn on the page: page 175 prints 1:15, 1:3:3:9 and 9:3:3. Do not turn 1:3:3:9 into the familiar 9:3:3:1.
- Page 176 Punnett square: the lY × lY cell prints LlYY (not llYY) and the llyy cell prints أصفر (not أبيض), although the body gives 15 أصفر :1 أبيض. Keep both cells as printed.
- Punnett squares printed as a ruled grid with أمشاج الأب spanning the gamete columns and أمشاج الأم in the leftmost column (page 176) are tables: put أمشاج الأب in the Markdown header row, not in a bold line above the table, start with the rightmost gamete column, and keep أمشاج الأم as the last column.
- When a table cell prints a genotype with a phenotype word under it (LLYY / أصفر), join them with a space; do not add parentheses that are not printed.
- Page 176 prints 'تعطى نباتات الجيل الثاني' with an undotted final ى, and the heading spells 'Cummulative' with a double m. Keep both as printed.
- Page 177 prints the rabbit coat-colour allele symbols flat on the baseline (C+, cch, ch). Write them as plain text; do not restore superscripts such as $C^+$, $c^{ch}$ or $c^h$ unless the page draws them raised.
- Page 177 draws the W/w allele pair as two separate chromosome lines, each with its letter above a thick mark. It is an uncaptioned figure (alt text 'شكل', labels W and w), not a fraction such as $\dfrac{W}{w}$.
- Page 177 prints 'أظهار' in item أ and 'إظهار' in item ب. Keep each one as printed.
- Page 178 prints the rabbit coat-colour alleles flat on the baseline (c+>cch>ch>c, cchc, cchch, chch); only the plus signs inside the table are superscript. Do not rewrite them as $c^{ch}$ or $c^h$.
- In table cells that hold an Arabic term and its English equivalent (page 178 'مزركش Agouti'), the Arabic is printed first at the right edge; write the Arabic first, and list the genotypes in a cell from the right edge leftwards (c+c first, c+c+ last).
- Page 180 prints '(2n=16)' for the haploid number (العدد الفردي) of male bees, although the same page writes '(n = 16)' for the haploid number above. Keep '2n=16' as printed.
- The heading on page 180 shows '1.6' left to right; by the right-to-left section-number rule it is written '### 6.1 تحديد الجنس اعتماداً على اختلاف عدد الصبغيات'.
- Page 180 prints 'أنثي' and 'والأنثي' with a dotted ي in two places and 'الأنثى' with ى elsewhere. Keep each one as printed.
- Page 181 prints both 'أنثى' and 'أنثي' (dotted final ya), and 'الأنثى' and 'الأنثي'. Keep each one as printed; do not make them match.
- In figure 13 (page 181) the word stands to the right of its chromosome number, so write the word first ('ذكر n = 16', 'ملكة 2n =32'). List each row's labels right to left, and keep the uneven spacing around '='.
- Page 184 body text prints some bracket pairs with both brackets on the same side of the symbol ('((X', 'X))', 'XX))', '((O'), next to correct ones such as (XX) and (XO). Keep each one as printed; do not rebalance them to (X), (XX) or (O).
- Sex-determination crosses (page 184, figures 15ب and 16) are listed row by row from right to left, with the ratio colon kept in its printed position, and the spacing inside each label is kept as printed ('1 XY' beside '1XX', 'XYذكر', 'ذكرX O', 'X X أنثى').
- Page 185, figure (17): the parents row prints the sexes swapped ('ذكر ZW' and 'ZZأنثى'), against the body text and the offspring row (ZW أنثى, ZZ ذكر). Keep the parents row as printed; do not swap the labels.
- Page 185, figure (17): the W gamete has no 1 beside it, although both Z gametes do. Write the label as 'W' and do not add the 1.
- The line 'أسئلة تقويم ذاتي' in large red display type above a question box is a section heading (page 186, as on page 164): mark it '### ', not bold.
- In the yellow question box on page 186 the kasra of وضِّح, بيِّن and عرِّف is printed so low that it touches the line underneath, where it looks like a fatha on الكائنات, بالرسم and (أ). Write it as the kasra of the upper word, never as a fatha on the lower one.
- Page 187 prints the English gloss as 'Ear Hairy', in that word order. Keep it as printed; do not change it to 'Hairy Ear'.
- The headings on page 187 show '1.7' and '2.7' left to right; by the right-to-left section-number rule they are written '### 7.1' and '### 7.2'.
- PDF page 188 prints the genotype in the solution flat, as 'XbYo', although the table above it prints superscripts ($X^b Y^o$). Keep the flat form as plain text; do not restore the superscripts.
- PDF page 188 prints 'بعمي الألوان' with a dotted ي twice in the example question, but 'بعمى' in the table and 'عمى' in the body. Keep each one as printed.
- Page 189 (printed 181), haemophilia cross: the الآباء line prints the girl's genotype as $X^H H^h$, although the solution line above it prints $X^H X^h$. Keep $X^H H^h$; do not change the H to X.
- Numbered disease lines printed in black bold on their own line, such as '2. مرض نزف الدم (عدم التجلط، الناعور) Haemophilia:' on page 189, are numbered section headings even though they are not coloured. Mark them '### ' and keep the printed colon.
- Page 192 note 1 prints the genotype with its second plus at the left end (⁺h⁺h). Write $^+h^+h$; do not correct it to $h^+h^+$.
- Page 192 prints 'أنثي' in note 1 but 'أنثى' in notes 2 and 3, and 'أن كان' in note 2 where 'إن كان' is expected. Keep each one as printed.
- Page 192 draws two uncaptioned crosses inside curly braces (أ and ب). Each one is its own figure with alt text 'شكل' and a label list; the result lines below the braces (100% ... and 3 ... : 1 ...) are ordinary text, one paragraph each.
- Write a cross or a genotype ratio as one math run in the printed left-to-right order (e.g. $h^+h^+ \times hh$). Separate runs on one Arabic line reverse when rendered and put each genotype under the wrong parent.
- Page 194 body text prints '(الشكل 91)' with reversed digits, where the figure sequence gives 19. Keep 91 as printed.
- Section numbers in chapter 10 look like '1.10' left to right on the page (page 194). Write them as chapter.section: 10.1.
- Page 194 prints 'مرتبطةLinked genes' with no space between the Arabic word and the English term. Keep them joined.
- Page 194 prints فإنّ، لأنّ and أنّ with a shadda and no fatha. Do not add the fatha, even though other pages print it.
- Page 195, figure (19): the first-generation label prints 'رُمادية' with a damma, while the second-generation label prints 'رمادية' without it. Keep each one as printed.
- Page 195, figure (19): the second-generation row prints the coefficient 1 only beside gwgw ('GWGW : GWgw : GWgw :1 gwgw'). Do not add a 1 to the other genotypes.
- Page 195 body text: the double stroke that seems to sit under 'قد' is the tanween of 'فمثلاً' on the line below. Write 'قد' with no kasra.
- Page 196, figure (20): the small letters at the crossover point are legible at crop density as G W, G W and a final w; only the letter at the left of the lower strand is unreadable. Write [غير مقروء] for that one letter, not for the whole group, and do not fill it in as g.
- When a printed caption carries doubled punctuation, reproduce it in the image alt text as well as in the bold caption line.
- Page 197 prints 'الطفرة تغيير مفاجيء' in the first definition box but 'الطفرة الصبغية تغير يحدث' in the second. Keep each word as printed and do not make them match.
- On page 197 the bulleted labels 'فما المقصود بالطفرة؟' and 'أسباب حدوث الطفرات' are printed bold, but 'أنواع الطفرات' is printed in regular weight. Write the first two as '- **label**' and the third as a plain bullet.
- Page 198, item 4 prints the colon before the English term ('الحذف (الفقد) :Deletion هو'), unlike items 1-3, where it follows the term. Keep it as printed; do not move it to match the others.
- Page 198 prints 'الإنتقال' (hamza under the alif) in the paragraph above the list and 'الانتقال' in item 1. Keep each spelling as printed.
- Chromosome diagrams (page 198) print only the gene letters, with arrows and a plus sign. Write the letters in order with the printed → and +, and never add phrases such as 'الصبغي الأول قبل الإضافة' or 'ينتج عنه'. No caption is printed on page 198, so the alt text is 'شكل'.
- Page 199 prints 'الطاقم الصبغي ( (n = x فإنها' with two opening brackets and no closing one; keep the brackets as drawn and do not tidy them to '(n = x)'.
- Chromosome-mutation figures (page 199, figure 21) print only the mutation name and the lettered segments. Write the name as one bullet and each chromosome row as spaced letters with the printed arrow (A B C D E F G → A B E D C F G); never add words such as 'صبغي' or 'الصبغي الأول'.
- The line 'أسئلة تقويم ذاتي' above a question box (page 201) is printed alone in red heavy display type with no colon. It is a section heading: mark it '### ', not bold.
- The book's typeface stacks ت on a following ج or ح, so its two dots sit high above the ligature (page 201 'الناتجة' and 'تحدث'). Read the dots before dropping the letter: the word is 'الناتجة', not 'الناجة'.
- A red line standing alone in the heavy display font with no colon, such as 'سجل النسب' on page 202, is an unnumbered section heading: mark it '### ', not a bold line.
- Pedigree charts (page 203, figure 23) print words only in the symbol legend. List just those labels (أنثى سليمة، ذكر سليم، ذكر مصاب); do not add 'مفتاح الرموز:', a description of each symbol's shape, or a summary of the chart.
- Page 205 prints 'البويضة الخالية O)) من الصبغي X' with both brackets on the same side of O. Keep 'O))'; do not repair it to '(O)' and do not add words around it.
- Page 205 prints 'اثنان من صبغي الجنس X' with a single X, and no '(X O)' after 'بحيوان منوي X'. Do not change the first to XX and do not add the second.
- Lettered syndrome lines on page 205 are not headings: 'أ. متلازمة تيرنر Turner’s Syndrome' is printed in body-size black bold (write a bold line), while 'ب. متلازمة كلينفلتر Klinefelter’s Syndrome' is printed in regular weight (write a plain line). Do not make them match.
- Page 206 prints 'تركيبها الصبغيي XXX' with a doubled ي. Keep 'الصبغيي'; do not correct it to 'الصبغي'.
- Page 206 runs 'وتتكررمتلازمة' together with no space. Keep it as printed; do not split it.
- The heading on page 206 shows '2.12' left to right; by the right-to-left section-number rule it is written '### 12.2'.
- On unit opener pages (136 'الوراثة', 210 'النِّظامُ البيئِي') the large red unit title takes '## '; the 'الوحدة ...' line above it and the English subtitle below it stay plain lines, not bold.
- The Unit 3 title on page 210 is printed with harakat: 'النِّظامُ البيئِي'. Keep them; do not reduce it to 'النظام البيئي'.
- The chapter title on page 213 prints its number as the Arabic-Indic digit '١.' ('١. الدورات البيوجيوكيميائية'), while the section number 1.1, 'تدريب (1)' and '(الشكل 1)' on the same page use Latin digits. Keep each digit form as printed; do not make them match.
- The book prints a damma on 'أُخرى' (twice on page 213). Keep it; do not reduce it to 'أخرى'.
- Page 214, figure (1): the photosynthesis label is printed 'التمثيل الضوي(1)', without the hamza seat; keep 'الضوي', do not correct it to 'الضوئي'. The numbers (1), (3) and (4) are jammed against their labels, while (2) and (5) have a space before them; keep the spacing as printed.
- Page 216 prints the verse citation as '(57)الأعراف', with the number before the sura name and no space between them. Keep that order and spacing; do not rewrite it as 'الأعراف (57)'.
- Page 217 prints a dotted final ya in 'مدي' and 'الوسطي' where alef maqsura is expected, and prints 'وثباتا' without tanween. Keep all three as printed.
- Kasra is sometimes set so low that it seems to sit on the next line: on page 217 the kasra of 'يُلاحِظُ' lands above 'كائنات' and the kasra of 'حِقَب' lands above 'الداينوصورات'. Give the mark to the word above it, and do not add a fatha to the word below.
- The part-opener page 224 is treated like a unit opener: its large red title, printed over two lines, is one '## ' heading ('الموارد الطبيعية التي وفرها الله، سبحانه وتعالى، في النظم البيئية'), and its uncaptioned photograph takes the alt text 'شكل', never an empty alt text.
- Page 229 prints its section numbers with the glyphs '2.1' and '3.1' from left to right; read right to left as chapter.section they are 1.2 and 1.3. Write '### 1.2' and '### 1.3'.
- Low vowel marks (kasra, tanween kasr) can sit so far below their word that they touch the line beneath (page 229: تُمثِّل, مراوحٍ ضخمةٍ, الريِّ). Attach such a mark to the word above it, not to the word below as a fatha (القدم, not القدمَ).
- A kasra in this book sits low enough to look like a fatha on the line below (page 231: the kasra of 'أُحْسِن' hangs over 'النظم', and that of 'سنُبيِّن' hangs over 'المطيرة'). Give the stroke to the letter above it; do not write 'النَظم' or 'المطَيرة'.
- Page 231 prints 'النظم البيئة المائية' with البيئة, not البيئية. Keep it as printed.
- Page 233 prints the section heading 'أولاً:الغابات المدارية المطيرة' with no space after the colon; keep it closed up and mark the line '### '.
- Page 233 prints 'تتغذي عليها' with a dotted ya; do not change it to 'تتغذى'.
- Page 242 prints 'مورداً اقتصادياً مهما' with no tanween on 'مهما'; keep it bare, do not write 'مهماً'.
- The fish photos on page 242 (الصورة 9, 10, 11) each carry a small blue handwritten mark that is not legible even at crop density. Write one '- [غير مقروء]' bullet under each caption; do not omit the mark and do not guess a name.
- Numbered lines with a closing bracket, such as '4) الحدائق (الشعاب) المرجانية' and '5) غابات مقابر الإنسان أو (الشورى) Mangrove forests' on page 244, are printed alone in the red heavy display font. They are numbered section headings: mark them '### ', not bold.
- Page 244: the caption of الصورة (14) prints 'الشعب المرجانية' while the heading prints 'الشعاب' and the label inside the photo prints 'شعاب مرجانية'. Keep each one as printed.
- A mark that seems to sit under a word may belong to the line below: on page 244 the mark under 'نعمان' is the damma of 'أُحادية'. Check a native-density crop before writing a kasra or tanween.
- Page 245 body text says (الصورة 51) directly above the photo captioned الصورة (15); do not reconcile the two numbers.
- Page 245 prints 'فالسودان، على سبيل المثال، غنى بحيواناته' with ى; do not change it to 'غني'.
- A kasra that belongs to a shadda is printed low under its letter and can look like a mark on the line below (page 245: 'تُكَوِّن', 'البريِّة'); check a crop before dropping it.
- A caption printed on two lines, such as page 245 'الصورة (15): ... (الشورى)' followed by '(يلاحظ الجذور التنفسية)', is one caption: join both lines in the alt text and in the bold caption line.
- When a page prints several separately captioned photos side by side (page 246, الصورة 16 to 20), emit the figure blocks row by row and right to left within each row: the right-hand photo comes first (16 then 17, 18 then 19).
- Page 251 prints the past-tense verbs 'غيِّر' and 'وأضرِّ' with a kasra on the shadda letter; keep the kasra, do not drop it or change it to a fatha.
- The soil section heading on page 251 shows the glyphs '3.2' left to right; read right to left as chapter.section it is '### 2.3 التربة Soil', following section 2.2 on page 242.
- Page 253, question 2 prints 'للمحافطة' with ط (no dot), while the other questions on the page print 'المحافظة'. Keep it as printed.
- The kasra of a shadda-kasra pair (وضِّح, بيِّن) is set very low in this book and can touch the line below. Give it to the word above; do not read it as a fatha on the word beneath it (page 253: 'وأفسدها', not 'وأفَسدها').
- The red line 'أسئلة تقويم ذاتي' printed alone above a question box is a section heading: mark it '### ', not bold.
- Page 55, drawing (2): the native crops (crops/55.img0.webp, crops/55.tile1.webp) show the ear label as 'مكان تكوين الأُذن', with a damma on the hamza, while both reads have 'الأذن'. The page was not changed, because the two reads agree there and it is not a hunk.
<!-- observed:end -->
- Settled on 2026-12-23 at 500 dpi: page 47 prints 'يرقات مُغلفة' (a dot over the second letter), not 'معلقة'; pages 88, 89, 90 and 102 print 'انتثار' with ث. Printed misspellings stay: 'الكيمائية' (221, 228), 'الميكانيكة' (125), 'الأبويين' (179), 'الصبغيية' (199), 'ووالحيوان' (207).
