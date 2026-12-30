# Transcription contract — sd/g12/history

You transcribe scanned textbook pages into Markdown. One input image, one output file.

Book: التاريخ — History (sd curriculum, g12).
Language: ar (RTL — right-to-left). Terms printed in another script stay inline, in place, as printed.

## For each page N you are assigned

1. Read the image `pages/<N>.webp` (relative to the book directory). Read the image BEFORE anything else.
2. Write the transcription to the output file your caller names (normally `pages-md/<N>.md`).

## The rules

**Transcribe. Do not correct, normalize, modernize, translate or summarize.** Reproduce what is printed, including the book's own digits exactly as they appear (Arabic-Indic ٣٤، ١٠٠٠ stay Arabic-Indic; Latin digits stay Latin). Do not fix the book's spelling or punctuation. Do not add explanation, notes or commentary of your own.

**Do not repair the book.** Printed books contain real errors: wrong figure numbers, reversed dates, non-standard spellings, mismatched labels. Transcribe them as printed. Cross-referencing another page to "establish" the right value is out of scope and produces a file that disagrees with the scan. If you notice an apparent error, transcribe it as printed and say so in your final status line. Never silently fix it. The cases already observed in THIS book are listed at the end of this contract — every one of them was "corrected" by a transcriber once and had to be reverted.

**Never guess.** If a word or span is genuinely illegible, write `[غير مقروء]` in its place. If a whole page is unreadable, write `[غير مقروء]` and nothing else. Plausible-looking invented text is the single worst failure here: it is undetectable later. Marking uncertainty is always the correct choice and is never penalised. A later pass re-reads illegible spans from a higher-resolution crop; it can only do that if you marked them.

**Reading order.** Follow the logical reading order of the page: right to left, top to bottom. On a two-column layout the right column is read fully before the left. Never interleave columns.

**Headings.** These are the book's 4 chapter titles. When a line on the page is one of them, or clearly a chapter opener, mark it `## `:

الثورة والدولة المهدية في السودان ١٨٨١–١٨٩٩م · الحكم الثنائي والحركة الوطنية في السودان · دولة الخلافة العثمانية والأطماع الاستعمارية في العالم العربي · حركات التحرر العربية

Numbered section headings inside a chapter get `### `. The 41 lesson titles from the book's contents are ordinary `### ` candidates when printed as headings. Do not invent a heading for a page that has none, and do not promote a bold run-in label to a heading.

**Tables** become real Markdown tables, with the columns in printed order (rightmost printed column = leftmost Markdown column, so the rendered RTL table matches the book). Never flatten a table into prose. Numbers inside tables are the highest-value content — read them carefully. **A table is a ruled or shaded grid only.** A cross, a flow chart, a genetics diagram, a labelled drawing or any arrangement of labels joined by arrows is a FIGURE, not a table: transcribe its labels as a list (below), never as a Markdown table. Every table row must have the same number of cells.

**Right-to-left notation carries the PRINTED order.** The rule above is not only about ruled tables. Matrices, equations and any horizontal arrangement of terms are set right-to-left in these books, so the LaTeX source must reproduce the printed order, not the left-to-right mathematical convention: the rightmost printed matrix column is the FIRST LaTeX column, and an equation printed with its fraction rightmost is transcribed fraction-first. The renderer draws the result mirrored relative to the page — that is expected; never reorder to 'fix' it. An identity, symmetric or transpose matrix CANNOT be used to check this, because it is unchanged by the reversal: settle direction on a spot where the text asserts a relation between named entries (e.g. a line claiming two matrices differ at a specific element), or from a right-edge crop.

**Mirrored glyphs are transcribed by MEANING, not by shape.** The comparison and bracket glyphs (`<` `>` `≤` `≥` `⊂` `⊃`, parentheses, braces) are bidi-mirrored by the renderer, so a shape-faithful read inverts them. Resolve each one against the page's own arithmetic — if the line concludes a value is less than 1, the operator is `<` whichever way the glyph leans. Arrows are NOT bidi-mirrored: a limit whose arrowhead points left toward its target is still `\to` in LaTeX. Disagreement over these is the single largest source of false defects in this corpus; settle it on the page, do not flag it.

**Arabic typography, transcribed as printed.** Justified lines are stretched with kashida/tatweel (U+0640) — that is justification, not spelling: write the plain form. These books frequently omit the hamza (`الاحصاء`, `فان`, `باجراء`) and use a dotless final ya (`التى`) — keep both exactly as drawn; never normalise a bare ا to إ/أ or restore a dot, even when the same word is spelled differently elsewhere on the page. A heading may therefore not string-match the contents list; that mismatch is expected, not a defect. Latin digits appearing among Arabic-Indic ones (`س ≤ 1`) are printed that way — keep them.

**Math is set the way the book draws it.** Stacked fractions (numerator over a rule) are `\frac{}{}`, never an inline solidus; tall parentheses drawn around one are `\left( \right)`; a factor struck through when a fraction is reduced is printed notation, `\cancel{}`. Display equations on their own line use `$$...$$`, one block per printed line with any leading `=` inside the block; formulas inside a sentence use `$...$`. Negative numbers set with the book's long dash keep `–`, not an ASCII hyphen. Whitespace inside math is discarded by the renderer, so spacing differences there are never a defect.

**Run-in labels stay plain.** A bold-faced label printed at body size and running into its line (`الحل :`, `مثال (١) :`) is a label, not a heading: no `#`, and no `**` unless the contract's heading rules say otherwise. A title printed bold, CENTRED and larger than the body is a heading. Decide paragraph breaks from the margin (openers indent, continuations sit flush), not from the line gap: a gap around a display-height element is ordinary leading.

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

**A centred or boxed identity is stored in LOGICAL order** — the RIGHTMOST printed phrase comes FIRST in the Markdown line. Writing such a line in the order the eye scans it left-to-right renders the box reversed. The same holds for a display equation that carries a side note: the equation is set to the RIGHT of the note, so the equation is written first.

**Figure label bullets follow the page's reading order — right to left, then top to bottom.** A label run that marches left to right is a defect even when every individual label is correct.

**Chapter-opener pages** carry only a couple of bold centred lines inside a decorative frame: an `الباب <ordinal> :`-style label and the chapter title. **Only the chapter title takes `## `**; the ordinal label stays a plain line, with no heading mark and no `**`. The decorative frame is page decoration, NOT a figure — emit no image reference, no alt text and no label list for it. Display titles on these pages are set with decorative kashida stretching; transcribe the plain spelling.

**Arabic letters are never placed inside a math run in these books.** Write an Arabic symbol's subscript with the Unicode subscript character (ط₁ ط₂), not as `$ط_1$`, and keep a reference number or an Arabic gloss OUTSIDE any `$$` block. A unit word ending a display-equation line belongs inside that line's block as `\text{}`, never broken onto its own paragraph.

**Small single-letter figure labels must be read from a native-density crop**, not from the page render — at render density letters such as س and ك are routinely confused, and two independent reads can make the SAME error. Cross-check against the letter the body text uses for that quantity; if it stays ambiguous, mark it illegible rather than choosing.

**Do not make the book consistent.** Where one line spaces a unit, a label or a run-in colon one way and the next line spaces it another, reproduce each occurrence exactly as drawn. Numbered items printed as `N)` keep the parenthesis — never turn it into `N.`.

## Observed in this book (do not repair)

Each line names a real case a transcriber once "fixed". Transcribe these exactly as printed.

<!-- observed:begin -->
- The ISBN on page 4 is printed with only 12 digits, `978-99942-53-1-2` — keep it as printed, never add a digit; the line is written `ردمك ISBN 978-99942-53-1-2`, with ISBN before its number.
- On contents page 7 the entry الدرس التاسع : عهد الخليفة عبدالله (١٨٨٥ -١٨٩٨) has no page number printed; leave its الصفحة cell empty.
- Contents page 7 prints اسباب without a hamza in الدرس الثاني : اسباب قيام ونجاح الثورة المهدية; keep it.
- On the contents pages the green hamza of الأهداف touches the blue title line above it; it does not belong to that line, so the unit title reads الاستعمارية with a bare alef, not الإستعمارية.
- The contents page prints the seventh lesson of الوحدة الثانية as ١٩١٨ -١٩٢١م although the eighth lesson starts at ١٩٢٥; keep ١٩٢١ as printed there.
- The contents page prints ايران، الغاء، الاصلاح، الاسلامي and اسرائيل without hamza, while الأول، الأهداف، الأقطار and الأوربي carry it — keep each as printed.
- The end-of-lesson labels أسئلة : and نشاط : are printed alone on their own line inside a coloured box or plate — they are section headings, not run-in labels: write them as `### أسئلة :` and `### نشاط :`.
- Page 27: the question أكمل ما يلي is numbered ١ although it follows question ١ and precedes question ٣ — keep ١, do not renumber it to ٢.
- Page 27: no comma is printed between طيبة القرشي and فشودة — do not add one.
- The boxed label أسئلة : that opens a lesson's question list is printed at body size at the right margin: write it as a plain line, with no ### and no **.
- On the maps, river and wadi names are small, slanted and sometimes touched by the river line: read them from the native-density and turned crops before marking them illegible.
- Page 34: the name is printed لبتن in ضد لبتن and على لبتن بك but لبتون in استسلم لبتون بك — keep each spelling where it stands.
- Page 34: تحت قياد الأمير is printed without a final ة — do not write قيادة.
- Page 34: فإنطلقت and للأقليم are printed with these hamzas — do not write فانطلقت or للإقليم.
- Page 36: the book prints مجئ (not مجيء) — keep it.
- Page 36: questions ١ and ٣ under أسئلة end with a full stop although they are questions — keep the full stop, do not change it to ؟.
- Sub-section titles printed in heavy blue type alone on their own line, with the paragraph starting on the next line (خط المهدي : and أسلوبه : on page 45), are section headings, not run-in labels: write them as `### ` even though they are body-sized and not centred.
- Page 45: لإطلاعه is printed with a hamza under the alef and محي الدين with one ya — keep both spellings.
- Page 45: the footnote × انظر ملاحق الباب الثاني has no matching × in the body — keep the footnote line and do not add a mark to the body.
- Unnumbered side headings printed in the blue heavy display face, alone on their own line with the text starting as a new paragraph below (الديباجة :، التخاطب :، الموضوع :), are section headings, not run-in labels: write them with `### `.
- Page 46: the print reads يأتي قي المقدمة with قي — keep it, do not correct it to في.
- Page 46: the heading الخاتم is printed without a colon although the other headings on the page have one — do not add it.
- The facsimile Mahdist letters draw the final ya without dots (فى، الذى، المهدى) — keep it dotless.
- In the facsimile letters the year digits are written on top of the stretched word سنة — write سنة first, then the digits.
- Page 49 prints بمنزله (undotted final ه) in «بمنزله خليفة أبي بكر الصديق» — keep it, do not write بمنزلة.
- The ordinal label of a lesson (الدرس العاشر on page 53), printed in a decorative colour plate above the lesson title, stays a plain line with no heading mark; the lesson title below it takes `### `.
- Page 53: بعد وصوله إلى الحكم مباشر سنة is printed without a final ة — do not write مباشرة.
- Page 53: a single long dash is printed after كما كان يفعل المهدي with no opening dash before it — keep the one dash and do not add its pair.
- Page 54 prints its short numbers in Arabic-Indic digits just like its years (٩ مارس, ٢٠٠ ألف, ٧٢ ألف) — do not switch them to Latin digits.
- Page 56: الجيوش الايطالية is printed without a hamza — do not write الإيطالية.
- Page 56: مصر.وبعد is printed with no space after the full stop — do not add one.
- The numbered items of a unit's الأهداف list are printed with Arabic-Indic digits (١. ٢. ٣. … ١٠.) — never convert them to Latin Markdown list numbers (1. 2. 3.).
- Page 67 prints its numerals in Arabic-Indic digits (١٨٩٩م، ١٩ يناير، ٢١ فبراير، ١٩٥٣م، ٢٢°) — never convert them to Latin digits.
- Page 67 prints «أن تجعل من نفسها شريك القوي» without ال on شريك — keep it, do not write الشريك القوي.
- Page 67 prints «اتفاقية الحكم الثنائي وتقرير المصير في ٢١ فبراير عام ١٩٥٣م» — keep الثنائي, do not write الذاتي.
- Question and item numbers in the أسئلة sections are printed in Arabic-Indic digits (١. ٢. ٣.) — never write them as Latin 1. 2. 3.
- In the الحكم الثنائي agreement questions the first true/false item (هدفت بريطانيا من توقيع اتفاقية الحكم الثنائي) is numbered ٢, not ١, and the next item is also ٢ — keep both.
- The same questions print بر يطانيا with a gap and إلي with a dotted final ya — keep both as printed.
- Years and picture numbers on page 70 are printed in Arabic-Indic digits (١٨٩٩م, ١٩٠٠-١٩١٦م, صورة رقم (١)) — never convert them to Latin digits.
- Page 70: the closing parenthesis after ١٩١٦م is printed with a space before it and none after it, «(١٩٠٠-١٩١٦م )واستفادت» — keep that spacing.
- Page 71: in the table of governors-general the last name, السير نوكس هلم, is printed without parentheses although the six names above it have them — do not add them.
- Page 71: the table prints the name as السير هربت هدلستون — keep هربت, do not write هربرت or هيوبرت.
- years in the body text are printed in Arabic-Indic digits (١٩٠٠، ١٨٩٥م) — never write them as Latin digits (1900, 1895م)
- The map of the provinces (خريطة رقم (١)) prints المديرية الإستوائية with a hamza under the alif — keep it, do not write الاستوائية.
- The book prints the name جميس روبرتسون (not جيمس) on page 79 — keep جميس.
- The book prints the college name ماكر يرى as two words on page 79 — do not join it.
- Unnumbered side headings printed in maroon type alone on their own line, with the text starting on a new line below (مقدمة : and تطورات الاقتصاد السوداني ... : on page 87), are section headings, not run-in labels: write them with `### `.
- Page 87: the heading is printed خلال الفترة الحكم الثنائي with الفترة — keep it, do not write فترة.
- Page 87: كما أضطرب is printed with a hamza on the alef and منذ مجئ with the hamza on a final ya — do not write اضطرب or مجيء.
- Page 87: وفي عام ١٩١٢ is printed without م after the year, and no full stop is printed before it — do not add either.
- The book swaps final ه and ة in places (`رفضت الجريدة نشرة`, `لمده عام`) — keep each as printed.
- The book prints `تدعوا` with a final alif for the singular verb (`جمعية اتحاد القبائل السودانية التي تدعوا`) — keep it.
- Page 106: the first paragraph prints إلي and الي (with a dotted ya) where later paragraphs print إلى — keep each spelling where it stands.
- Page 106: الذين نجحوا and لإثني عشر are printed this way — do not write اللذين نجحا or لاثني عشر.
- Page 106: «من( ١٩٢٤ إلى ١٩٣٤م)» is printed with no space before the opening parenthesis and one after it — keep that spacing.
- Page 109: the caption is printed الزعماء الدينيون الثلاث — do not write الثلاثة.
- Page 109: the prepositions are printed علي and إلي with a dotted final ya, but إلى السودان is undotted — keep each one where it stands.
- The book prints أدي إلي with a dotted final ya, and the imperative أشرح with a hamza — keep both as drawn.
- A question line that opens with a printed long dash (– اكتب عن الموضوعات التالية:) keeps the – character; an ASCII hyphen turns it into a Markdown bullet.
- The Unit Three opener title prints a stray hamza-shaped mark under دولة: write plain دولة, with no kasra; the same title prints والاطماع without a hamza: keep it.
- The map خريطة رقم (١) prints نهر قزل ارماف with a final ف — keep it, do not change it to ارماق.
- The map خريطة رقم (١) prints بحر مرمره with an undotted final ه — keep it, do not write مرمرة.
- The map خريطة رقم (١) prints لشام, cut off at its right edge — keep it, do not complete it to الشام.
- The book writes أوربا and الأوربي with a single و — keep it, do not change it to أوروبا.
- Page 136: the questions print للأتراك العثمانية, توسع العثمانية and الانهيار الأولى — keep all three, do not write العثمانيين or الأول.
- Page 136: the blanks in the fill-in questions are printed with five dots in (١) and (٣) and four dots in (٢) and (٤) — keep each count.
- Page 140, map (٣): the labels البحر الاسود, البحر الاحمر and البحر الابيض المتوسط are printed without hamza, and آسياالصغرى without a word space — keep them, even though the body text prints آسيا الصغرى with a space.
- The map خريطة رقم (٤) prints محيط الهندي with no ال, and سينا with no final hamza: keep both, do not write المحيط الهندي or سيناء.
- When an ordinal such as أولاً : is printed alone on its own line above a section title (السلطات المركزية :), keep the ordinal as a plain line and give ### only to the title.
- Page 152: بالاستانة is printed without a madda on the alef — do not write بالآستانة.
- Page 152: no full stop is printed between مبادئ الإسلام and وكانت أحكام المفتي نهائية — do not add one.
- Page 156: the items of question ١ go from (ح) to (ي) with no (ط) — keep the printed letters, do not re-letter them.
- Page 156: item (ي) is printed اهتمت الدولة بالاتفاق على التعليم — keep بالاتفاق, do not write بالإنفاق.
- Page 156: item (ح) prints يعطي للملتزم with a dotted final ya, while الوالى in items (جـ) and (ز) is undotted — keep each as printed.
- The title of الدرس الخامس on page 158 is printed تدهور دولة الفلافة العثمانية وانهيارها, with ف in place of خ — keep الفلافة.
- Page 158 prints the reign of السلطان محمود الثاني as (١٨٠٨ – ١٨٣٠م) — keep ١٨٣٠.
- Page 159: the heading is printed عوامل الضعف الحارجية : with ح, no dot — keep it; do not write الخارجية there.
- A red ordinal standing alone on its line at body size (أولاً : / ثانياً :) is a plain label with no heading mark; the blue display-face title under it takes ### .
- A day number standing alone before a month name (في ٩ سبتمبر ١٨٨١م) is printed in the same Arabic-Indic digits as the year — write ٩ (U+0669), not the Latin 9 it resembles.
- Page 181 prints the name both as البارودي and, one line later, as الباردوي — keep each as drawn.
- Page 181 prints المواطنيين with a doubled ya — keep it.
- Day numbers in dates on page 181 are printed in Arabic-Indic digits (١١ يوليو ١٨٨٢م، ١٥ يوليو ١٨٨٢م) — never write them as Latin 11 or 15.
- Page 182: the line (انظر خريطة رقم (٧) points to map 7 while the map printed under it is captioned خريطة رقم (٦), and its outer parenthesis is never closed — keep both numbers and the missing parenthesis as printed.
- Page 182: the book prints خطأ فادحاً with no tanween on خطأ — do not add one.
- Page 183 prints إلىسيدنا with no space between the two words — keep it joined.
- Page 183 prints its day numbers in Arabic-Indic digits (١٤ سبتمبر، ٣ ديسمبر، ٢٣ يوليو) — never write them as Latin digits.
- Page 188 prints «وتمكن الأفغاتي من التأثير» with ت instead of ن, although the name is الأفغاني everywhere else on the page — keep الأفغاتي there.
- Page 195: the print reads عرب الحجاز والشام والعراق ، ومتطوعين — keep ومتطوعين, do not write ومتطوعون.
- Page 195: question ٢ is printed أدرس الخريطة with a hamza on the alef — keep it, do not write ادرس.
- Page 195: the name is printed الحسين بن على with a dotless final ya — keep it, do not write علي.
- PDF page 196 prints التنافس الأستعماري once with a hamza, beside الاستعماري elsewhere on the page, and prints both أسبانيا and إسبانيا — keep each occurrence as drawn.
- The label نشاط : printed in maroon on a shaded colour plate, alone on its line with the activity text below it, takes `### `.
- Page 197: the print reads على اعطاء فرنساء جنوب الأناضول with a final hamza on فرنساء — keep it, do not write فرنسا there.
- Page 197: اعطاء and واعطت are printed without a hamza on the alef, and لونا without tanwin — do not add them.
- Page 198: the body prints مؤتمر سان ريمو ١٦أبريل ١٩١٦م although the heading below it prints ١٩٢٠م — keep ١٩١٦م, do not correct it.
- Page 198: the sentence كما نادت مبادئ ولسون بعقد is broken by the misplaced words مؤتمر سان ريمو ١٦أبريل ١٩١٦م انقسم مؤتمر الصلح الي عدد من المؤتمرات الفرعية . before عصبة الأمم — keep the words in the printed order.
- Page 198: a comma is printed inside حق تقرير، المصير — keep it.
- Page 198: the print has مسؤلية with one waw, الي without a hamza in الصلح الي عدد, and الاقطار without a hamza in خضعت الاقطار — keep all three.
- Page 199: the table prints ايطالي, الايطالي and اريتريا without a hamza, and question ٤ prints احداثها — keep all four, do not add the hamza.
- Page 201: the print reads وقد أتي هذا النضال أكله with a dotted final ya — keep أتي, do not write أتى.
- Page 201: the question is printed أذكر جنسية الاستعمار with a hamza on the alef — keep it, do not write اذكر.
- Page 203, map 1: the sea label is printed بخر العرب with a dot on the second letter — keep it, do not write بحر العرب.
- Page 203, map 1: the country label is printed مورتانيا without a ي after the ر — keep it, do not write موريتانيا.
- Page 203, map 1: the legend prints ايطالي and اسباني with a bare alef, and a space before each closing period — keep both.
- Page 204: the print reads التي أدي ضغطها with a dotted final ya — keep it, do not write أدى.
- Page 204: the print reads للجنود البريطانين with one ya — keep it, do not write البريطانيين.
- Page 204: the quotation marks around وثيقة الشرف والاستقلال are both printed as ” — keep the curly marks, do not write straight ones.
- Page 205 prints «يريدان إلا يقع أي تبدل إقليمي» with the hamza below the alif — keep إلا, do not change it to ألا.
- Page 205 prints «ميثاق الأطلنطي الذي وقعه تشرشل» followed by the dual «وأعلنا فيه أنهما» — keep both, do not add a second name.
- A section title printed alone on its own line in the blue heavy display face, with body text starting on the next line, is a `### ` heading even when it is unnumbered, indented rather than centred, and ends with a colon.
- Page 206: the name is printed بيغن in the heading مشروع معاهدة صدقي بيغن and in صدقي – بيغن, but بيفن in المستر بيفن and مع بيفن — keep each occurrence as drawn.
- Page 206: the dates ٤فبراير ١٩٤٦م and صدقي – بيغن (١٩٤٣م) are printed that way — do not correct either year.
- Page 206: the print reads إلا انه وجدا إصراراً and مصطفي النحاس — do not write أنه, وجد or مصطفى.
- Page 211: the treaty is printed ( صالح جبر – بيغن ) with غ — keep بيغن, do not write بيفن.
- Page 211: the print has معاهده ١٩٣٠م with a final ha twice and معاهدة ١٩٣٠م twice, and مطار الحبانيه with a final ha — keep each occurrence as drawn.
- Page 212: item (ج) reads تأسس ( حلف بغداد عام ١٩٥٥م with an opening bracket that is never closed — do not close or remove it.
- Page 212: the first question is numbered أ- and the second ٢- — do not change أ- to ١-.
- Page 212: the book prints ضع أجابتك with the hamza above the alif — do not change it to إجابتك.
- Page 214 prints «سياسة ووجهه نظر مغايرة» with a final ه — keep ووجهه, do not write ووجهة.
- Page 214 prints «ليس آمنا علي ملكة من أطماع الشريف حسين» with a dotted ة — keep ملكة, do not write ملكه.
- Page 215: the print reads التقدم في الأرضي الحجازية — keep الأرضي, do not write الأراضي.
- Page 215: the print reads كانت معجزه with a final ha and وضمة إلي بلده with a ta marbuta — keep both, do not write معجزة or وضمه.
- Page 216 prints «الملكة العربية السعودية» twice with one mim — keep الملكة, do not write المملكة.
- Page 216 prints «استنجد أمامها السيد حسن الإدريسي» and «لم يعترف أمام اليمن» with the hamza above the alif — keep أمام, do not write إمام.
- Page 216 prints «ولكنهما فشلاً في ذلك» with tanween — keep it, do not write فشلا.
- Page 216 prints «تقويه مركزه» with an undotted final ha — keep it, do not write تقوية.
- The end-of-lesson labels أسئلة : and نشاط : are printed at body size in a small box at the right margin — write them as plain lines, with no # and no **.
- Question 2 (أ) on page 217 prints حصاراُ عنيفاً, with a damma on the first word — keep it, do not change it to حصاراً.
- Page 218 prints وجعلت عاصمته دمشق for لبنان الكبير — keep دمشق, do not change it to بيروت.
- Page 218 prints وربطة بالاقتصاد (with ة), فاثاروا and أسوا استغلال — keep all three spellings.
- Page 219 prints «ودمروا جزاءاً كبيراً منها» with an alif before the hamza — keep جزاءاً, do not write جزءاً.
- Page 220 prints إلا إنها لم تكن مطلقة اليد with the hamza below the alif, and يتمتعان الان without a madda — keep both, do not write أنها or الآن.
- Page 221 prints «ونالت كل من سوريا ولبنان استقلالها التام» — keep استقلالها, do not write استقلالهما.
- Page 222 prints «انتهاج سياسية الملاينة» — keep سياسية, do not write سياسة.
- Page 222 prints فانشأ, «وان كانت» and «اشد منها» without the hamza — keep all three as printed.
- Page 223 prints «لواء اسنكدرونه» with the ن before the ك — keep it, do not write اسكندرونه.
- Page 223: the first question is numbered أ- and the second ٢. — do not change أ- to ١.
- Page 223 prints «ثورة ١٩٢٥السورية» with no space after the year — do not add one.
- Page 224: the activity line prints لسوريا الكبري with a dotted final ya — keep it, do not write الكبرى.
- Page 224: column ( أ ) of the matching table is printed empty in all five rows — leave the cells empty.
- On page 226 the maroon, regular-weight, body-size line كتلة العمل الوطني : under a bold blue heading is a plain label line, not a heading: no ### and no **.
- Page 226 prints ونتيجة لهذه التطورات الأحداث في المنطقة with no و between التطورات and الأحداث — keep it.
- The questions print معني (with a dotted ya) for معنى — keep it.
- The questions print ودورة (with ة) for ودوره — keep it.
- The map of المغرب prints أسفي with a hamza on the alef, not آسفي — keep it.
- Page 234, question ٣ prints «قارن بين أقوال اليهود المتشتتين» — keep أقوال, do not change it to أحوال.
- Page 234 prints «الفلستينيون» with ت in the list of ancient peoples, beside فلسطين with ط — keep both spellings.
- The boxed green label «أسئلة :» at the right margin is body size — write it as a plain line, with no heading mark.
- Page 239 prints «جمعية (أحباء صهيون) التي أسست في اسطنبول عام ١٨٢٢م» — keep ١٨٢٢, do not correct the date.
- Page 239 prints «مراسلات الحسين – ماكهون» — keep ماكهون, do not write مكماهون.
- Page 239 prints «ولم تكون واضحة المعنى» — keep تكون, do not write تكن.
- Page 239 prints «من سكان ، فلسطين آنذاك» with a comma after سكان — keep the comma.
- Percentages on page 239 are printed with Arabic-Indic digits (٧٪ and ٩٣٪) — do not write them with Latin digits.
- The book prints the name صمويل هربرت in this order in a question on the British Mandate in Palestine — keep it, do not reorder it to هربرت صمويل.
- The book sometimes prints a raised ’ where a comma is expected (خمس سنوات ’ على) — keep the ’, do not turn it into ،
- a day number printed tight against its month name (٢٩نوفمبر) is in Arabic-Indic digits like the year beside it — keep the digits Arabic-Indic and do not add a space
- Page 253, question ١ هـ prints «الرئاسة الأمريكية عام ١٩٤٤م» for Roosevelt's successor — keep ١٩٤٤م, do not change it to ١٩٤٥م.
- Page 254 prints «أمعاناً في تضليل وخداع العرب» with the hamza above the alif — keep أمعاناً, do not write إمعاناً.
- Page 254 prints «من بينها أربعة وخمسين دبابة» — keep it, do not correct it to أربع وخمسون.
- Page 254 prints both أميركا and الأمريكيين / الأمريكان — keep each spelling as drawn.
- Page 256 prints «وأوفق القتال» with the ف before the ق — keep it, do not write وأوقف.
- Page 257 prints متستسلمين (not مستسلمين), لم تجروء (not لم تجرؤ) and إدعاءات (not ادعاءات) — keep all three as printed.
- A short title alone on its line in the blue heavy display face, such as مشكلة اللاجئين : on page 257, is a section heading and takes ### even though it is not numbered or centred.
- Page 259 prints the name ديفيد بن غوربون with ب — keep it, do not write غوريون.
- Page 259 prints إنهاء الانتداب in one question and انهاء الانتداب without the hamza in the next — keep each as drawn.
- Page 23 prints «قيما عرُف بالسياحة الأولى» with a ق and with the damma over the ر; keep both, do not write فيما or عُرف.
- The book prints وأبور (steamer) with a hamza on the alef — keep it, do not write وابور.
- Page 35 prints «تحت رأية المهدية» with a hamza on the alef (not راية) — keep it.
- Page 35 prints the tribe name as «الأمرأر» with a hamza on both alefs — keep it.
- The book prints both للتخلى (dotless final ya) and التخلي (dotted) in the same paragraph, and وحرىّ with a dotless ya and a shadda; keep each as drawn.
- Page 43 prints «على حسب ما اقتضه الظروف والملابسات» with اقتضه, not اقتضته — keep it as printed.
- On page 44 the red numbered headings are printed with spaces inside the parentheses, ( ٤ ) ( ٥ ) ( ٦ ), while the blue lettered heading (ج) is printed tight — keep each as drawn.
- The book prints للإحتكاك with a hamza under the alef and لان without one (page 51) — keep both as drawn.
- the book prints وجزي الله الأنصار خيراً with a dotted final ya (not وجزى) — keep it
- Page 58 prints عثمان ابن عفان and, later in the same paragraph, عثمان بن عفان; keep each as printed.
- Page 58 prints تغيراً with one ya (not تغييراً), and the closing dash after سنرى is shorter and thinner than the opening one; keep it as a hyphen.
- The book prints «تحت قيادة يعقوب أخو الخليفة» (not «أخي») and «كل عشرين جندي» (not «جندياً») — keep both as printed.
- The book writes the Mahdist army rank as «رأس المية» right after «كل مائة» — keep both spellings, do not make them match.
- Page 73: the list of departments prints الزراعة الغابات with no dash between the two words, although the other items are separated by dashes — do not add one.
- The book prints «وقد كان من أعضائه السكرتيرين الثلاثة», «التي قادها ضابط في الجيش المصري» and «اثنين وخمسين عضوا شمالياً» (no tanween on عضوا) — keep all three as printed.
- Page 92 prints «وفي عام ١٩٢١م١ افتتحت» with a stray ١ after the م — keep the extra digit.
- Page 92 prints «السكة حديد» without ال on the second word — do not change it to «السكة الحديد» or «السكك الحديدية».
- Page 103 prints «فأنضم جنودها» with a hamza on the alif, and «عطبره» with a final ه — keep both.
- Page 103 prints the preposition both as «إلي» (dotted) and as «إلى» (undotted), and «سوي», «علي», «الأولي» with a dotted ya — keep each occurrence as drawn.
- The book prints بالمستشفي and المبني with a dotted final ya where ى is expected (page 104) — keep the dots.
- The book prints the name يحي الفضلى with a dotted ya and no alef maqsura on يحي, and a dotless final ya on الفضلى — keep both as drawn.
- The book sometimes prints على as علي and أخرى as أخري with a dotted final ya, while حتى and إلى on the same page have a dotless one — keep each as drawn.
- The book sometimes omits the hamza, as in وقد اصدر and لظنها انه — keep the bare alif.
- Page 112 prints «وبقى الأشقاء يسيطرون» with a dotless final ya — keep وبقى, do not change it to وبقي.
- The party list prints الاتحاديين» والاتحاديين» with closing quotation marks and no opening ones — do not add the missing marks.
- Page 115 prints أنشق with a hamza, الي جناحين with a dotted ya, ونادي الحزب (twice) with a dotted ya, and واصدر / اصدر without a hamza — keep each one as drawn.
- Page 125 prints «تمت البيعة لابنه الحسين» and «وبعد مقتل الحسين تنازل أخوه الحسن عن الخلافة», with the two brothers' names swapped — keep both names as printed.
- Page 125 dates the battle of مرج دابق «عام ٩٢٣هـ (١٥١٦م)» — keep ٩٢٣ as printed.
- Page 125 prints «وانداح اثره» and «الاستانة» without a hamza or madda — keep both as printed.
- Page 129 prints الاقطاعية without the hamza and, two lines later, الإقطاعية with it, and prints اتيح without the hamza — keep each one as drawn.
- Page 129 prints a full stop in the middle of the sentence «غربي الأناضول . (بورصة) و(نيقية) .» — keep it.
- Page 130, footnote 1 prints «من أسرى المسحيين . صغار السن»: keep المسحيين without the first ي and keep the full stop before صغار, even though the body of the same page prints المسيحيين.
- the book prints صمد العثمانيين لنكسة أنقرة (not العثمانيون) — keep it
- the book prints the name both as (تيمور لنك) and as (تيمورلنك) on the same page — keep each occurrence as drawn
- Page 137 prints the name محمد as محد once, in (ودخل محد الفاتح القسطنطينية) — keep محد there.
- Page 142 prints two different dashes: a long heavy one (المقدسة –, بركات –, بحاكم مصر –) written –, and a short thin one (بالحجاز-, المكرمة -) written - ; keep each as drawn, even when the two open and close the same phrase.
- Page 142 prints والامارات and احباط without hamza — keep them.
- The book prints اركان الدولة أربعة without the hamza on اركان, although أركانها carries it earlier in the same sentence — keep both as printed.
- Page 155 prints «وقد كان تمويله يتم الأوقاف ومن أهل الخير» with no «من» before «الأوقاف» — keep it, do not add the missing word.
- The review questions print the same mark ” both before and after a quoted statement (٣. ” للجيش العثماني … أركانها ”) — keep ” on both sides, do not change the first one to “.
- Page 164 prints «الاسمية» without hamza in «سيادتها الاسمية» and «الإسمية» with hamza in «الخلافة الإسمية»; keep each as drawn.
- Page 164 prints «الايمان الرسمية» without hamza and «لشئ» with the hamza on the ya; do not change them to «الأيمان» or «لشيء».
- A quotation may be closed with a second opening mark, both marks drawn facing the same way (« وقوف الدولة العثمانية ... للقضاء عليها « وضِّح ذلك): keep « in both places, do not turn the second into ».
- The book prints فشل ولاتها في العراق على القضاء على تلك الحركة — keep the first على, do not change it to في.
- Page 170 prints «هال الآتراك ومحمد علي» with a madda on الآتراك, although «والجنود الأتراك» just before it has a hamza — keep both as printed.
- Page 170 prints «ساد الأمن والاستقرار الطرق والبلاد» with no في before الطرق — do not add it.
- The book writes the family names both with and without the alef on the same page (مملكة بن الرشيد, تواجه بن السعود beside ابن الرشيد, ابن السعود) — keep each occurrence as drawn.
- Page 177 prints ظلت إيطاليا مستعمرة لليبيا (the two countries look swapped) — keep it as printed.
- Page 177 prints لمقترحات الدائنيين with a doubled ya — keep it, do not shorten it to الدائنين.
- Page 177 prints هيأة رسمية with the hamza on an alef — keep it, do not change it to هيئة.
- Page 177 prints انجلترا without a hamza but الإنجليزية with one — keep each as drawn.
- The book prints the name محمد عبده once as «محمد عبد» (ذهب الشيخ محمد عبد إلى بيروت) — keep it without the final ه.
- The book prints «أن أسالك» without the hamza on the second alif — keep it, do not write أسألك.
- The book prints both إيران and ايران on the same page — keep each occurrence as drawn.
- The book spells the word for empire both الامبرطورية and الامبراطورية, even on one page (page 187) — keep each occurrence as printed.
- The book prints «والقى» and «والاقناع» without the hamza (PDF page 190) — keep both as printed.
- Page 191, question 5 prints للملكة العربية السعودية with one م — do not change it to للمملكة.
- The questions on page 191 open and close a quotation with the same mark (« … « in question 1, ” … ” in questions 4 and 5) — keep the printed mark at both ends, and do not pair them or use straight quotes.
- The book prints «مما أدي لظهور» with a dotted final ya (أدي, not أدى) — keep it as printed.
- The book prints «مم أدى لاندلاع المقاومة» (PDF page 209) where the sense gives «مما» — keep «مم».
- The book prints «أثارة حماس الشعب» with the hamza above the alif (PDF page 209) — do not change it to «إثارة».
- Page 225 prints «الاستقلال الاقتصادي والاضطهاد السياسي» — keep الاستقلال, do not change it to الاستغلال.
- Page 225 prints the tribe's name as «درياغل» with a dal — keep it, do not change it to ورياغل.
- Page 225 prints «القوات الفرنسية الاسبانية» without و in the first paragraph on the Moroccan resistance, and «الفرنسية والاسبانية» in the last — keep each as printed.
- Page 231 prints «من جنوبي غزة حتى ما بعد الكرنك» — keep الكرنك, do not write الكرمل.
- Page 231 prints «هذه القبائل (الفلستينيون)» with ت, and «حروبات عنيفة» — keep both, do not write الفلسطينيون or حروب.
- Page 231 prints «يعقوب بن اسحق» and «واحرقوها» without the hamza — keep both as printed.
- Page 238 prints وايطاليا without a hamza and نوفمبر١٩١٧م with no space before the year — keep both as printed.
- The book dates the Biltmore conference «مؤتمر في فندق بلتمور في مايو ١٩٤٤م» (page 250), though it was held in 1942 — keep ١٩٤٤م as printed.
- Page 255 prints الجيش السورى with a dotless final ya while other words on the page (الصهيوني، العراقي، الأردني) carry the dots — keep each as drawn.
- Page 266 prints «أن يطبق على السودان اتفاقاً لا يحتوي على نص خاص» with اتفاقاً in the accusative — keep it, do not change it to اتفاق.
- Page 267 prints «والرعايا المصرين» with a single ya — keep it, do not write المصريين.
- Page 57: the table header is printed الاجابة without a hamza — keep it, do not write الإجابة.
- Page 102 prints no full stop between «في مطلع عام ١٩٢٤م» and «تشكلت قيادة الجمعية» — do not add one.
- The map خريطة رقم (٢) prints الرومللى with two lams, stretched along a diagonal — write it as one word, not الروملى or الروم للى.
- The map خريطة رقم (٢) prints أدرنه, وارنه, البوسنه, الأستانه and الموره with an undotted final ه — keep it, do not write ة.
- The map خريطة رقم (٢) prints البحر الاسود and البحر الادرياتيكى without a hamza, while الأفلاق and الأناضول carry one — keep each as drawn.
- Page 147: the four reasons under أسباب تفوق العثمانيين على الشعوب : each open with a printed long dash — write each as its own paragraph starting with –, not as a Markdown bullet with a hyphen.
- The map خريطة رقم (٤) prints the city label left of أدرنة as قوصية with ص — keep it, do not write قونية.
- Page 153: the footnote ends تحت إمرة والى with a dotless final ya, although the body prints الوالي — keep والى, do not write والي.
- Page 153: the footnote number is printed ٢ followed by a small raised × — write ٢×, not ٢*.
- Page 48: the facsimile letter reads وكذلك موعود بجميع البلاد with an undotted ع — do not write موجود.
<!-- observed:end -->
