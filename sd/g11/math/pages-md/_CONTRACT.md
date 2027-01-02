# Transcription contract — sd/g11/math

You transcribe scanned textbook pages into Markdown. One input image, one output file.

Book: الرياضيات — Mathematics (sd curriculum, g11).
Language: ar (RTL — right-to-left). Terms printed in another script stay inline, in place, as printed.
Printed book page = PDF page number − 0.

## For each page N you are assigned

1. Read the image `pages/<N>.webp` (relative to the book directory). Read the image BEFORE anything else.
2. Write the transcription to the output file your caller names (normally `pages-md/<N>.md`).

## The rules

**Transcribe. Do not correct, normalize, modernize, translate or summarize.** Reproduce what is printed, including the book's own digits exactly as they appear (Arabic-Indic ٣٤، ١٠٠٠ stay Arabic-Indic; Latin digits stay Latin). Do not fix the book's spelling or punctuation. Do not add explanation, notes or commentary of your own.

**Do not repair the book.** Printed books contain real errors: wrong figure numbers, reversed dates, non-standard spellings, mismatched labels. Transcribe them as printed. Cross-referencing another page to "establish" the right value is out of scope and produces a file that disagrees with the scan. If you notice an apparent error, transcribe it as printed and say so in your final status line. Never silently fix it. The cases already observed in THIS book are listed at the end of this contract — every one of them was "corrected" by a transcriber once and had to be reverted.

**Never guess.** If a word or span is genuinely illegible, write `[غير مقروء]` in its place. If a whole page is unreadable, write `[غير مقروء]` and nothing else. Plausible-looking invented text is the single worst failure here: it is undetectable later. Marking uncertainty is always the correct choice and is never penalised. A later pass re-reads illegible spans from a higher-resolution crop; it can only do that if you marked them.

**Reading order.** Follow the logical reading order of the page: right to left, top to bottom. On a two-column layout the right column is read fully before the left. Never interleave columns.

**Headings.** These are the book's 8 chapter titles. When a line on the page is one of them, or clearly a chapter opener, mark it `## `:

الدوال الأسية واللوغاريثمية · الهندسة التحليلية (الإحداثية) · المتباينات والبرمجة الخطية · الإحصاء · حساب المثلثات · التحويلات الهندسية · الأعداد المركّبة · المتتاليات

Numbered section headings inside a chapter get `### `. The 57 lesson titles from the book's contents are ordinary `### ` candidates when printed as headings. Do not invent a heading for a page that has none, and do not promote a bold run-in label to a heading.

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

### math-science

- Numeric glyphs are content: keep each decimal separator as drawn (Arabic ٫, comma or dot; with or without leading zero) even when mixed on one page, keep padding zeros, and keep the printed multiplication glyph (×, or a Latin X — never \times). A percent sign printed left of its number is written after it, spaced: ٩٠ ٪.
- In a Latin-digit reference (section 2-5-3, figure, example, equation) the bidi engine can draw the parts in either visual order. Settle the order by hierarchy — which component is the chapter, checked against the chapter or lesson the page belongs to — on the native-density crop, never from glyph order on the page render.
- Equations, products and matrices are set right to left: store the rightmost printed term first in the LaTeX source, and the rightmost printed matrix column is column 1. The rendered math looks mirrored against the page; that is expected — never reorder to the left-to-right convention. An identity or symmetric matrix cannot test this.
- A stacked fraction (numerator over a rule) is \frac{}{}, never an inline solidus, and gains no parentheses the print lacks. Limits printed above and below Σ belong inside the math run as \sum_{…}^{…}, never as orphan text lines above and below the sentence; a Σ printed without limits stays bare.
- A unit or chapter opener's decorative frame (arch, scroll, curl) is not a figure: transcribe only the printed title lines, with no image reference and no label list. If an opener carries a real uncaptioned illustration, its alt text is the bare word شكل, never a composed description.

## Independence

When your caller says the read is independent (an audit read, a benchmark run, or an adjudication), you must not open any earlier transcription of the page — not `pages-md/<N>.md`, not `pages-md-audit/`, not `gold/`, not `textbook.md`. Reading them turns a measurement into a copy. The image and this contract are your only inputs.

## When you finish

Reply with ONE line only: `done <first>-<last>, <count> files, illegible: <page list or "none">, printed-errors: <page: what, or "none">`. Do not paste any transcribed text back. It all lives in the files.

## Observed in this book (do not repair)

Each line names a real case a transcriber once "fixed". Transcribe these exactly as printed.

<!-- observed:begin -->
- The unit-objectives page prints أهداف الوحدة in a coloured tab at the right margin and لماذا ندرس … ؟ as a coloured label at the right margin: neither is centred or numbered, so write both as plain lines, never with ###.
- Page 6, objective ١٤ prints واللوغريثمات without the alif while the rest of the page prints اللوغاريثمات — keep both spellings.
- The fifth item label is drawn in the connected form (هـ), never a bare (ه); keep the tatweel.
- Page 8, exercise (١–١) question 3 prints the imperative أكتب with a hamza on the alif — keep it, do not change it to اكتب.
- Page 11, solution (ب) of مثال (٤) prints the first denominator as ٤ with exponent ١/٣ although the question has ١/٢: keep ١/٣.
- Page 11, exercise ٥ of تمرين (١–٢) letters its items (أ) (ب) (د) with no (ج): do not reletter them.
- Page 11, exercise ٤ (ج) of تمرين (١–٢) prints the whole number ٢ to the left of the fraction ٧/٩: write the fraction first, $\frac{٧}{٩} ٢$, and do not reorder it.
- Item letters are printed with both brackets (أ) in some places and with only the closing bracket ب) in others, even on one page: copy each as drawn.
- The tall thin brackets with rounded corners around fractions are round brackets at every size, including an outer pair around an inner pair: write \left( \right), never \left[ \right].
- Item labels are printed with both brackets, (أ) (ب) (ج): write both, never أ) alone.
- Page 16, مثال (٣): the function is printed ق= ح ← ح+ with an equals sign, not a colon — keep the =.
- Page 16, last line: the check after مثال (٣) is printed د (٣/٢) although the example names its function ق — keep د.
- Page 17, item ٥ prints الدلة (not الدالة) and item ٤ prints تزايديه (final ه without dots); keep both as printed.
- Inequality signs are printed for right-to-left reading: a sign whose point is on the left and whose open side faces the right-hand term means the right-hand (first) term is larger, so store it as > or \geq with the rightmost term first; never copy the drawn shape as <.
- Page 18, exercise (١–٤) question 7 prints زيادة ثابته with a final ه and الأعداد الحقيقة without the second ي — keep both.
- Page 18, exercise (١–٤) question 6 prints ارسم رسماً دقيقاً منحنى الدالة without a lam on منحنى — keep it.
- Page 19, مثال (٢): the minus of the exponent is printed in the denominator, beside the ٥ and below the fraction rule — write \frac{٣}{-٥}, never -\frac{٣}{٥}.
- The worked solutions write أفرض with a hamza on the alif (أفرض أن لو ...), and sometimes without أن after it — keep both as printed.
- The pale grey words مراجعة المجلس العلمي printed behind a figure are a watermark, not a figure label: leave them out.
- The book prints the logarithm as a joined, stretched لـو with its base underneath: write it `$\text{لو}_{٢} س$`, with \text around لو so the letters stay joined, no tatweel, and the base as a subscript (a stacked base as `_{\frac{١}{٣}}`).
- Page 27 prints the decimal separator as a comma (٠,٠٠١ ، ٤,٧): write the comma where it is drawn, not ٫.
- Page 27, مثال (١), prints للوغريثمات without the alif although the same page also prints اللوغاريثمات: keep each spelling as drawn.
- The decimal separator in this book's numbers is drawn as a comma on the baseline (٠,٧٩٢٥ ، ٧,٢) — write the comma, not ٫.
- On page 29 the decimal separator is drawn as a comma (٢,٣٢١٩ ، ١,٧٧١٢), not the Arabic ٫ — keep the comma wherever it is drawn that way.
- The book draws its decimal separator as a comma on the baseline between Arabic-Indic digits: write ٠,٥ and ٠,٣٠١٠ with a comma, never with ٫.
- The decimal separator in the page 31 table is a comma on the baseline (٧,٨ and ٦,٤): where a comma is drawn, write a comma, not the Arabic decimal sign ٫.
- The base of لو is printed low enough to touch the next line of text: a stray dot or stroke above a word under لو is part of that subscript (page 31: عما, not عماً).
- Page 32 prints اللوغريثمات (no alif after the غ) in خاصية الضرب في اللوغريثمات and اللوغاريثمات on the next line — keep each as printed.
- Page 32 prints تحتوي and تحتوى in the same sentence — keep each as printed.
- تمرين (١–١٠) question 1 (page 35) letters its items (أ) (ب) (ج) (هـ) (و) (ز) (س), with no (د) and with (س) after (ز): keep the printed letters, do not re-letter.
- The book writes both صيغة تغير الأساس and صيغة تغيير الأساس, even on one page — keep each as printed.
- Page 37, تمرين (١–١١) item ١ prints the part label (ج) twice in a row, then (د): keep أ، ب، ج، ج، د and do not re-letter.
- The division sign is written as the printed glyph ÷ inside math runs, never \div.
- Page 38 prints the base condition of the logarithmic function as (أ ∈ ح⁺ – {٠}), although {١} would be expected — keep {٠}.
- A red display label at the right margin with no section number (الخصائص الأساسية للوغاريثمات:) is a plain text line, not a ### heading.
- The pale grey words مراجعة المجلس العلمي behind the text are a watermark — do not transcribe them.
- The number-set symbols are drawn as ornamented letters with a tail or loop (ح, ص, ط) — write the plain letter.
- A unit opener prints the unit label (الوحدة الثانية) in a small tab above the chapter title: write the label as a plain line and give ## only to the chapter title, so each opener yields one chapter heading.
- The أهداف الوحدة label on every unit-objectives page sits in a coloured tab at the right margin, neither centred nor numbered: write it as a plain line, never with ###.
- Page 41, objective ٧ prints المحورالصادي with no space between the two words — keep it joined.
- Page 42 prints بإعتبارها with a hamza under the alif, and mixes فى with في and الإحداثى with الإحداثي — keep each as drawn.
- The book often prints the preposition إلى as إلي with a dotted ya, and both forms can occur on one page; keep each one as drawn.
- The book prints the imperative أنظر with a hamza on the alif; do not change it to انظر.
- Page 49 prints بالإضافة إلي with a dotted ya and أنظر إلى with a hamza on the alif — keep both as drawn.
- Page 49 prints هي٥٠ with no space between the word and the number — keep it joined.
- The book prints إلي (dotted ya) for إلى, for example in 'إلي الصيغة' and 'إلي أيٍ من صيغ' — keep the dots wherever they are drawn.
- Page 55, مثال (٢) prints إلي with a dotted ya in إلي صيغة المقطعين — keep it, do not write إلى.
- Page 63, item 4 prints «الموازي المحور الصادي» without the lam that item 3 has in «الموازي للمحور السيني» — keep it as printed.
- Page 66, reason ٥ under لماذا ندرس المتباينات prints تحليل البيات, not البيانات — keep it.
- Page 66 prints الاقصى without hamza in reason ١ and الأقصى with hamza in reason ٢, and الذى with a dotless ya in reason ٢ and الذي in reason ٥ — keep each as drawn.
- The pale grey مراجعة المجلس العلمي behind the text is a review watermark, not content: leave it out.
- The book sets inequality signs right to left, so each sign looks mirrored on the page: a sign whose point is on the right means the right-hand (first) term is the smaller one and is written < or \leq inside $...$, and a sign whose point is on the left is written > or \geq; never copy the visual shape into the math run.
- Red body-size labels at the right margin with no section number (القيمة المطلقة :، بعض خواص القيمة المطلقة :) are run-in labels: write them plain, without ###. The numbered title in the yellow bar takes ###.
- Page 68 prints property (١) as | – أ | = أ with no bars around the second أ — keep it, do not write | أ |.
- Page 68, item (ب), prints = at the start of the line | ٥ | + | – ٣ | = ٥ + ٣ = ٨ — keep the equals sign, do not change it to ≤.
- Page 69 prints الحل : ( أ ) جيرياً with ي in the solution line, but جبرياً with ب in the مثال (١) line above it — keep each as printed.
- Page 70 prints الى without hamza in مثال (٣) and إلي with a dotted ya in its last line; keep both as drawn and do not unify them.
- The implication arrow between Arabic steps is drawn pointing left (⇐); keep that direction in the text.
- An unnumbered red label at the right margin that opens its own text (متباينة القيمة المطلقة ( < ، ≤ ) :) is a run-in label: write it as a plain line, not a ### heading.
- The pale grey words مراجعة المجلس العلمي behind the text are a watermark: do not transcribe them.
- The book prints «هناك حالتين يجب أن تؤخذ في الاعتبار» — keep حالتين, do not change it to حالتان.
- When a worked solution prints its two cases side by side (الحالة الأولى on the right, الحالة الثانية on the left), write the first case with all its steps, then the joining word (أو or و) on its own line, then the second case with all its steps.
- Inequality signs are printed for right-to-left reading, so the glyph looks mirrored on the page: a sign whose point faces the expression on its right means that expression is the smaller side. Write < or \leq for it with the rightmost term first, and do not copy the glyph's visual direction.
- Inequality signs in Arabic lines are drawn mirrored: a glyph that looks like > on the page, read from right to left, is stored as <, and one that looks like < is stored as >; the same holds for ≤ and ≥. Page 76 prints the pairs as ≤ أو ≥ and then < أو >.
- The word المستوى is also printed المستوي, and الذي also الذى, within one paragraph (page 76): keep each as drawn.
- The large grey words مراجعة المجلس العلمي behind the text are a watermark, not content: never transcribe them.
- Relation signs are set for right-to-left reading: a sign drawn < between ص on its right and ٣ س on its left opens toward ص, so it is written $ص > ٣ س$. Decide each sign by the term it opens toward, not by its shape on the page.
- The large grey words مراجعة المجلس العلمي behind the text are a watermark, not page content: do not transcribe them.
- Relation signs are printed for right-to-left reading, so the glyph looks reversed: the open side faces the larger term. Write the sign by its right-to-left meaning (س on the right with the sign open towards it is $س > أ$), never by its left-to-right shape.
- The book prints «إذا علمت أن طالب يقضي», «لإنتهاء الواجب» and «المستوى الاحداثى» in تمرين (٣–٤) — keep all three spellings, do not change them to طالباً, لانتهاء or الإحداثي.
- Page 80 prints نرسم المستقم (without the second ي) in the line أ / أولاً, while the line ثانياً prints المستقيم — keep both as printed.
- Inequality signs are printed for right-to-left reading: the point of the sign faces the smaller side. Store the rightmost term first and turn the sign to match, so a sign drawn like > between ٣ ص on the right and ٢ س + ٦ on the left is written $٣ ص < ٢ س + ٦$. This holds for strict signs exactly as for \leq and \geq.
- Page 85 carries a pale grey watermark مراجعة المجلس العلمي behind the text; it is page furniture, do not transcribe it.
- Page 87 prints قيمة ك جـ = ٣٩٠٠٠ without the word عند, while the parallel entries for أ, ب and د print قيمة ك عند — do not add it.
- The book prints الانتاج and للانتاج without a hamza, and the imperative أحسب with one (page 88): keep both as drawn.
- Inequality signs are drawn mirrored for right-to-left reading: a sign that looks like ≤ on the page between س (right) and ٢ (left) means س ≥ ٢ and is written $س \geq ٢$; a sign that looks like ≥ in that position is written \leq.
- A pale grey watermark مراجعة المجلس العلمي can sit behind the text; it is page furniture, do not transcribe it.
- The book prints تكلفه (with ه) beside تكلفة (with ة) on the same page, and final ya without dots in الكلى and رجالى; keep each as drawn.
- Page 91 prints | – أ | = أ with no bars around the second أ; do not add them.
- Page 91 prints بشترط (not بشرط) and تم نجد (not ثم نجد); keep both.
- Inequality signs are drawn mirrored for right-to-left reading: the drawn shape ≥ means less-or-equal and the drawn shape > means less-than. Write the sign by its right-to-left meaning, also when it stands alone in a sentence (الرمز ≤ أو ≥ ، الرمز < أو >), never by its drawn shape.
- Inequality signs are drawn for right-to-left reading, so the glyph looks mirrored on the page: a sign whose point faces the term on its right is \leq (or <) and one whose point faces the term on its left is \geq (or >), with the rightmost printed term written first in the LaTeX source.
- A table title printed inside the ruled grid, in a full-width cell above the column headings (مقاييس النزعة المركزية), is the first row of the table with an empty second cell, not a text line above it.
- The grey watermark مراجعة المجلس العلمي behind the text is page furniture: do not transcribe it.
- Page 98 prints أنُشيء with the damma over the noon and a final ـيء — keep it, do not move the damma to the alif.
- Inside $...$ write the printed operator glyphs × and ÷ themselves, not \times or \div.
- The book prints ننشيْ (dotted ya with a sukun) for ننشئ on page 109: keep it as drawn.
- The implication arrow between solution steps is drawn ⇐, pointing left to the next step: write it as the character ⇐ in the RTL line between separate math runs, not as \Leftarrow inside one run, where it would point back at the previous step.
- The symbolic median formula on page 109 prints Σ in front of the fraction ن/٢: keep the Σ.
- Subscripts on Arabic symbols are printed in Arabic-Indic digits (ك with a small ١ or ٢): write $ك_١$ and $ك_٢$, never $ك_1$ or $ك_2$.
- The book prints the imperative جدّ (find) with a shadda on the dal in مثال (٢) of section (٤–٧): keep the shadda where it is drawn.
- Subscripts on the frequency symbol ك are printed in Arabic-Indic digits: write $ك_١$ and $ك_٢$, never $ك_1$ and $ك_2$.
- The red line لماذا ندرس …؟ after the أهداف الوحدة box on a unit's objectives page is a body-size label at the right margin: write it as a plain paragraph, without ###.
- The axis letters س and ص in the figures are drawn with a long curled tail; it is a decorative swash, so write the plain letter with no ~ after it.
- The angle sign in the English headings is the Greek theta Θ, never the Cyrillic Ө.
- The body text can print النسّب with the shadda on the س while a section heading prints النّسب with it on the ن — keep each as drawn.
- The axis labels س and ص in the graphs can carry a long curled flourish off the letter's tail; it is the letter's shape, not a fatha — write plain س and ص, never سَ or صَ, unless a separate mark is drawn above the letter.
- Page 131: the table headers print نّسب المجموع and نّسب الفرق with a shadda on the first nun — keep it.
- Page 131: in the worked solution for ظا ١٩٥ the fraction prints ظا ١٥٠ and ظا ٤٥ without degree signs, while the rest of the line has them — do not add them.
- Page 132 prints stray equation fragments (٢ × and ١ – ( )٢ with empty brackets) over the first lines of a solution: transcribe them as printed, put a fragment that sits between two lines on its own line, never splice it into the sentence, and never fill the empty brackets.
- Page 132, exercise 1 (د) prints ظا ٩٨ and ظا ٣٧ without degree marks: do not add them.
- Page 133 prints the letter alif ا in place of the digit ١ in جا² هـ = ا – جتا² هـ: the stroke has no head, unlike the ١ on the lines around it. Keep the alif, written \text{ا} inside a math run.
- Page 135 prints a stray ١ outside the box edge before exercise item ج (١ ج.) — keep it.
- The English section title on page 135 is printed Half–Angles with an en dash — keep the en dash, not a hyphen.
- On page 136 a lone هـ is printed at the left margin after the half-angle formula for ظا; it belongs to no expression — keep it where it is printed, do not drop it or attach it to the formula.
- A small crossed box can be printed on or under an equals sign in an equation (page 137, first line); it is a missing-glyph artefact of the font, not a symbol — write the = and nothing for the box.
- The book prints نّسب with a shadda on the noon even without the article (table headers نّسب المجموع and نّسب الفرق, page 153) — keep the shadda.
- Page 155, exercise (٥ – ١٠), item 2-أ prints ظا ٤٥ and ظا ١٥ with no degree rings, although the items beside it have them: do not add them.
- On a unit opener page the unit label in the small tab (الوحدة السادسة) is a plain line; only the chapter title below it takes ##.
- A pale grey watermark مراجعة المجلس العلمي can lie behind the text, sometimes more than once on a page; it is page furniture, so do not transcribe it.
- Page 159, exercise (٦ – ١), item 1 prints إذا كانت النقطتين (not النقطتان) — keep it as printed.
- Page 160 prints a full stop and then a comma in منتصف د جـ . ، وسمّه: keep both marks.
- Page 160, rule box, prints ما اذا كان without the hamza: keep اذا.
- Page 162 prints أن قطرا متوازي الأضلاع يتقاطعان, not قطري: keep قطرا.
- Page 165 prints ونمده الى with no hamza and, a few lines below, ونمدّه إلى with one: keep each as drawn.
- Page 165 prints قس طول كلاً من: keep كلاً.
- The angle sign drawn with an arc across its opening (page 165) is written $\sphericalangle$, before the letters, not $\angle$.
- Page 166 prints stray bold س′ labels and a stray fraction –٥/٣ in and around its coordinate figures: keep them as figure labels, do not drop them as noise.
- A red display-type label at the right margin that is neither centred, numbered nor a lesson title (page 168: الانعكاس حول نقطة :) is a plain line, never with ###.
- Page 169 prints زاويا الرؤوس, while the box at the foot of the same page prints الزوايا: keep زاويا.
- The red unnumbered label at the right margin خصائص الانعكاس حول نقطة is a plain line, not a ### heading.
- The image of a point is printed with a slanted prime (أ′): write ′ (U+2032), not a straight apostrophe.
- Page 170 prints جدَ with a fatha on the dal and فماهي as one word: keep both as printed.
- Page 171 prints «ثم قارن بينهما» (dual) after a list of four segments: keep بينهما, do not change it to بينها.
- Page 172 prints «واتجاهه . س س'» with a full stop before the ray: keep the full stop where it is.
- Page 172 prints «بالمثل عيّن هـ بحيث» with no prime on هـ: do not add one.
- Page 172 prints «ثم اوجد» with no hamza: keep اوجد.
- Page 177 prints the angle sign with an arc between its arms: write $\sphericalangle$ there, not ∠.
- A red display line that stands alone and titles what follows (خصائص الدوران) takes ###; the red مثال (٧) : that opens its own text stays plain.
- The long curl on the axis letters س and ص in the coordinate figures is a decorative tail: write the plain letter, never with ~.
- The second image of a point is printed with two slanted primes (أ″): write ″ (U+2033), not two apostrophes.
- On page 179 the first exercise of تمرين ( ٦–٥) is printed with no number although the next is ٢– : do not supply ١–.
- A point named هـ is drawn in the connected initial shape: write it هـ with one tatweel, not a bare ه.
- Page 183 prints أدى إلي الحاجة with a dotted ya, and إلى توسيع with a dotless one on the same line — keep each as drawn.
- The number-set letters (ط ، ك ، ص ، ن ، ح) are drawn with ornamental tails or loops: write the plain letter, never a ~ after it, and keep a damma where one is drawn (طُ ، كُ on page 183).
- Exponents in this book's Arabic equations are printed as Arabic-Indic digits: write $س^٢$, never $س^2$.
- Page 191 prints الاعداد with no hamza in the red label خواص عملية الجمع على مجموعة الاعداد المركّبة : and الأعداد in the body: keep each as drawn.
- The red unnumbered label at the right margin خواص عملية الجمع على مجموعة الاعداد المركّبة : (page 191) is a plain line, not a ### heading.
- On page 203 the denominator of the middle fraction in the first line is printed (ص - ت ص)(س + ت ص), with ص as the first letter — keep it, do not change it to س.
- The large pale grey words مراجعة المجلس العلمي behind the text on page 203 are a review watermark, not page content — leave them out.
- Page 206, last paragraph prints تعلمّنا with the shadda on the mim, not تعلّمنا — keep it.
- On a unit-objectives page the tab أهداف الوحدة and the red label لماذا ندرس …؟ sit at the right margin, neither centred nor numbered: write both as plain lines, never with ###.
- The red unnumbered labels at the right margin أدرس الأنماط التالية للمتتاليات: and الحد العام للمتتالية: (page 209) are plain lines, not ### headings.
- A red bold body-size label at the right margin that ends in a colon, such as لتمثيل المتتالية بيانياً:, is a run-in label: write it plain, with no ### and no bold.
- Inequalities are set right to left, so the sign looks reversed on the page: with ن printed on the right and ٢ on the left, a sign drawn like ≤ opens toward ن and is stored $ن \geq ٢$; a sign drawn like ≥ is stored \leq. Check which side the sign opens toward, not its outline.
- Page 211 prints بعد ن دفعية (not دفعة) and, in its last line, خمسة اقساط without hamza — keep both.
- Inequality signs are printed for right-to-left reading: when the open side of the sign faces the term on its right, that term is the larger one. With the rightmost term written first inside $...$, write \geq (لكل $ن \geq ٢$), never \leq copied from the shape of the sign.
- A ruled grid whose cells hold drawn circles is a table: write the circles as ○ inside the cells, rows joined with <br>, and add no image reference for it.
- Page 218 prints عرفنا إن المتتالية الحسابية with the hamza below the alif — keep إن, do not change it to أن.
- The book prints حدين متتالين with a single ya (page 219) — keep it, do not write متتاليين.
- Page 220, exercise (٨–٤) item ١٥ prints كِّون with the shadda and kasra on the kaf, not on the waw — keep the marks on the kaf, while تكوِّن in items ١٢ and ١٦ has them on the waw.
- The red unnumbered label at the right margin الحد العام للمتتالية الهندسية: is printed twice on page 226: write it both times as a plain line, not a ### heading.
- Page 227 prints the third term once as حـ without a dot (بما أن أ ، ب ، حـ متتالية هندسية) although the rest of the page prints جـ — keep حـ there.
- Page 229, section (٨–٧), first body line prints the sum symbol as (حـ with subscript ن) without a dot, while every formula on the page prints جـ — keep the undotted حـ there.
- Page 229, the solution of مثال (١) prints ر = = ٢ with two equals signs and nothing between them — keep both and do not supply the missing ratio.
- The red unnumbered label at the right margin مجموع المتتالية الهندسية إذا عُلم حدها الأخير: (page 230) is a plain line, not a ### heading.
- Page 231 prints اعد الحل without hamza in the activity box — keep it, do not write أعد.
- Page 235 prints the imperative أفرض with a hamza on the alif — keep it, do not write افرض.
- In the recurring-decimal lines (page 235) the printed arrow runs from the decimal to ∞, with its head on ∞; inside a math run that starts from the right-hand term write it as \infty \leftarrow ٠,٣٣٣٣ so the head stays on ∞.
- Recurring decimals are printed as a decimal with an arrow whose head points to ∞ (pages 235 and 236): with the rightmost term stored first, write $\infty \leftarrow ٠,٣٣٣$ so that the arrow still points to ∞.
- Page 238 prints the arithmetic sum as جـ ن with ن on the baseline and the geometric sum with ن as a subscript (جـ_ن) — keep each as drawn.
- Page 238, exercise (٨–٩) question 3 prints the sum ١٩٤ and the nth term –٢٢ although they do not give a whole number for ن — keep both values.
- The large pale grey words مراجعة المجلس العلمي are a review watermark that recurs in this book (seen on pages 191, 203 and 204), sometimes behind the text and sometimes on empty paper — leave them out wherever they appear.
- A tanwin kasr can hang so low that it touches the line below (page 4: the mark of ومقترحٍ sits just above وتطويره) — give it to the word above it, once, and never to the word beneath.
- The number-set letters are drawn ornamentally (a looped stroke on ط, a looped tail on ح): write them as plain ط and ح, never with a damma (not طُ).
- The book prints يتبّين with the shadda over the ب — keep it, do not move it to the ي.
- تمرين (١–٣) question 9 prints ابسط without a hamza, while أبسط has one elsewhere on the same page — keep each as drawn.
- Page 22 prints the heading ابجديات الصورة اللوغاريثمية without a hamza on the first alif — keep it.
- Page 22 prints معرفّة with the shadda over the ف, while معرّف earlier in the same paragraph has it over the ر — do not unify them.
- Page 34 prints لإيحاد قيمته with an undotted ح, while لإيجاد قيمة in مثال(١) on the same page has its dot — keep each as printed.
- Page 34 prints لو ٥ = ٠,٦٩٩٩٠ (five decimal digits) under Log 5 = 0.6990 — keep both values as printed.
- A negative fractional exponent may be printed with its minus under the rule, beside the denominator (page 39, item 2(ب): م^{\frac{١}{–٢}}) — keep the sign where it is drawn, do not move it in front of the fraction.
- Exercise item letters may jump, as on page 39 question 4 where (ز) is followed by (س) and (ش) — keep the printed letters, do not renumber them (ح) and (ط).
- The book writes the imperative أنظر with a hamza (أنظر إلى الشكل) — keep the hamza where it is drawn.
- Page 52, exercise 5 prints ايجار without a hamza and كيلو متر as two words, although الكيلومترات is one word two lines later — keep each as printed.
- Page 53 prints وبقسمة الطرفين على أب نحصل : with no على after نحصل; do not add it.
- The book also prints the preposition إلى as الي, with no hamza and a dotted ya, on the same page as إلي; keep each one as drawn.
- Inside stacked fractions the angle symbol هـ is drawn with a shorter tail than in the body text; write it هـ in both places.
- The book prints the sine and cosine of هـ both joined (جاهـ، جتاهـ) and spaced (جا هـ، جتا هـ), sometimes on one page: keep the spacing each occurrence shows and never unify it.
- Page 59, تمرين (٢ – ٦) question 3 prints علي بُعد with a dotted ya, while the same question prints على الحائط with a dotless one — keep both as printed.
- Page 60 prints إلي with a dotted final ya (أنظر إلي الشكل) while على on the same page is dotless; keep each as drawn.
- Page 60 prints المباشرنحصل with no space between the two words; keep it joined.
- Page 61 prints «يساوي وحدتان» (not وحدتين), «إلي المستقيم» with a dotted ya, and «المستقيم ل :» with no subscript ٢ — keep all three as printed.
- Page 62, exercise (٢ – ٧) item 1 prints الذي معادلة without the final ه, while item 5 prints معادلته — keep each as printed.
- Page 62, exercise (٢ – ٧) item 7 prints ٤ص + ٢س = ٦ for the second line, which is the same line as س + ٢ ص = ٣ — do not change a coefficient or constant to make them distinct.
- The large pale grey line مراجعة المجلس العلمي that appears behind or below the text on many pages is a watermark, not content: leave it out.
- A linear equation printed inside a sentence with no exponent, subscript, root or stacked fraction (٣س + ٤ص– ٥ =٠) stays plain text with the printed spacing, without $...$.
- Page 90, item 6 prints «٨ حدات» without the و of وحدات, and «المستودعىن» with a dotless ya — keep both as printed.
- Page 90 mixes dotted and dotless final ya for the same word (يشتري / يشترى, الثاني / الثانى) and prints الأدبى dotless — keep each occurrence as drawn.
- The unit-objectives list on page 94 prints يجدّ with a shadda (the sense is يجد) and ينشئ جدول تكراري without accusative endings; keep both as printed.
- The book prints قيّم البيانات with a shadda on the ya (page 95), while القيم in the same paragraph has none: keep each as drawn.
- The book prints the plural قيم both with a shadda (قيّم، للقيّم) and without (القيم), and the imperative both as جد and جدّ, on the same page (p. 97) — keep each occurrence as drawn, never unify them.
- Page 105: مثال (١) prints «يبيّن الجدول قيّم للمتغيّر س» with a shadda on قيّم — keep it, do not write قيم.
- Page 105: in the cumulative-frequency table the row for ٢٤ prints «من ٤٧ حتى رقم ٥٣» with no «رقم» after «من», unlike the rows for ٢٢, ٢٣ and ٢٥ — do not add it.
- Page 106 prints the second median position for an even count as $\frac{ن + ١}{٢}$, with the rule under the whole of ن + ١, and then gives ٣٧ for ن = ٧٢; keep the fraction as printed, do not change it to $\frac{ن}{٢}$ + ١.
- In the المواقع column of the table on page 106, the row for ٣٣ prints من ٥٢ حتى رقم ٦١ without رقم before ٥٢, unlike the rows around it; do not add the word.
- Page 112 prints the heading gloss Mode from a Frequency Tables, with both the article a and the plural Tables — keep it.
- Page 112 prints the imperative جدّ and the word للقيّم with a shadda — keep the shadda where it is drawn.
- Page 118 prints جدّ كلاً من with a shadda on the dal — keep it as printed.
- Page 119 prints نجدّ with a shadda on the dal in «بينما نجدّ في الواقع» — keep the shadda.
- The book may print the degree sign on an angle on one side of an equation and omit it on the same angle in the expansion (جتا ( ٩٠° + هـ ) = جتا ٩٠ جتا هـ – جا ٩٠ جا هـ) — write the degree sign only where it is drawn.
- Page 140 prints ( ١٨٠ ± هـ ), ( ٢٧٠ ± هـ ) and ( ٣٦٠ ± هـ ) without a degree mark in the blue lead-in lines, while the tables below them print ١٨٠°, ٢٧٠°, ٣٦٠° — never add the degree mark to the lead-in lines.
- On p. 141 the degree sign is missing from angles inside stacked fractions (جا٣٠٠, جتا(٢٧٠–هـ)) while the same angle carries it in the running line — do not add it.
- Page 173 example 5 prints «أ (١ ، . )» with a low full stop where a zero is meant: keep the full stop, do not change it to ٠.
- Where the angle sign is drawn with a small arc across its two arms, write ∢, not the plain ∠ (the print mirrors it, with the vertex on the right).
- Page 176 prints the angle sign with an arc between its arms: write ∢ there, not ∠.
- In a negative angle the degree sign is printed against the digits: write $– ٧٠°$, never ٧٠–° with the dash between the number and its degree sign.
- The title of section (٧ – ٥) prints the noun تساوي with a dotted ya, while the verb تساوى in the body text is printed dotless: keep each as drawn.
- The book prints الجزأين الحقيقين (not الحقيقيين) beside الجزأين التخيليين on page 190 — keep it as printed.
- The large grey watermark مراجعة المجلس العلمي behind the text (page 192) is page furniture: do not transcribe it.
- Page 194 prints الاعداد without the hamza in «مجموعة الاعداد المركّبة كـ» while the same page prints الأعداد elsewhere — keep each as drawn.
- The book names the set of complex numbers with a lone كـ after «مجموعة الأعداد المركّبة» — it is a printed symbol, not a stray letter; keep it with its one ـ.
- Page 196 prints يساوي عدد حقيقي and يساوي عدد تخيلي with no accusative ending: keep them as printed.
- Page 196 prints عدد مركب with no shadda in item ١ and المركّب with a shadda elsewhere: keep each as drawn.
- The English subtitle of section (٧ – ٩) is printed Division of Complex Number, with a singular Number — keep it.
- The large pale grey line مراجعة المجلس العلمي in the empty lower part of a page (seen on page 201) is a review stamp, not lesson text: drop it as page furniture.
- A large pale grey watermark (مراجعة المجلس العلمي) can sit behind the body text: it is page furniture, do not transcribe it.
- Page 214 prints تسعة وتسعون مرة (not تسعاً وتسعين) — keep it.
- Page 215, exercise 4, prints ناقش الموضوع؟ with a question mark and وأكتب with a hamza — keep both.
- Page 216 prints أنشيء جدولاً (not أنشئ) — keep it.
- Page 224 prints «المتتاليتين أ ، ب أعلاه مثالاً على المتتالية الهندسية» at the start of a sentence; keep المتتاليتين and مثالاً, do not change them to المتتاليتان or مثالان.
- Page 225 prints الحد الآول with a madda in the definition box, and الحد الأول with a hamza further down — keep each as drawn.
- Page 225 prints لإيحاد with ح, not لإيجاد — keep it.
- Page 225 prints ثابته with ه in «يسبقه مباشرة ثابته» (twice) and ثابتة with ة elsewhere — never unify them.
- Page 81 prints a stray comma between نرسم المستقيم : and the equation ص + ٥/٢ س = ٥ — keep it.
<!-- observed:end -->
