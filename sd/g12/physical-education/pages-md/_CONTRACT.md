# Transcription contract — sd/g12/physical-education

You transcribe scanned textbook pages into Markdown. One input image, one output file.

Book: التربية الرياضية — Physical Education (sd curriculum, g12).
Language: ar (RTL — right-to-left). Terms printed in another script stay inline, in place, as printed.

## For each page N you are assigned

1. Read the image `pages/<N>.webp` (relative to the book directory). Read the image BEFORE anything else.
2. Write the transcription to the output file your caller names (normally `pages-md/<N>.md`).

## The rules

**Transcribe. Do not correct, normalize, modernize, translate or summarize.** Reproduce what is printed, including the book's own digits exactly as they appear (Arabic-Indic ٣٤، ١٠٠٠ stay Arabic-Indic; Latin digits stay Latin). Do not fix the book's spelling or punctuation. Do not add explanation, notes or commentary of your own.

**Do not repair the book.** Printed books contain real errors: wrong figure numbers, reversed dates, non-standard spellings, mismatched labels. Transcribe them as printed. Cross-referencing another page to "establish" the right value is out of scope and produces a file that disagrees with the scan. If you notice an apparent error, transcribe it as printed and say so in your final status line. Never silently fix it. The cases already observed in THIS book are listed at the end of this contract — every one of them was "corrected" by a transcriber once and had to be reverted.

**Never guess.** If a word or span is genuinely illegible, write `[غير مقروء]` in its place. If a whole page is unreadable, write `[غير مقروء]` and nothing else. Plausible-looking invented text is the single worst failure here: it is undetectable later. Marking uncertainty is always the correct choice and is never penalised. A later pass re-reads illegible spans from a higher-resolution crop; it can only do that if you marked them.

**Reading order.** Follow the logical reading order of the page: right to left, top to bottom. On a two-column layout the right column is read fully before the left. Never interleave columns.

**Headings.** These are the book's 10 chapter titles. When a line on the page is one of them, or clearly a chapter opener, mark it `## `:

أهمية النشاط البدني في حياة الإنسان · كرة القدم · كرة السلة · الكرة الطائرة · كرة اليد · تنس الطاولة · الألعاب الشعبية · إصابات الملاعب والإسعافات الأولية · تنظيم الدورات الرياضية والرحلات والمعسكرات · الألعاب الأولمبية الحديثة

Numbered section headings inside a chapter get `### `. The 56 lesson titles from the book's contents are ordinary `### ` candidates when printed as headings. Do not invent a heading for a page that has none, and do not promote a bold run-in label to a heading.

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
- A chapter opens with two centred display lines, the chapter number (الفصل الأول) and then the chapter title: each is its own ## line, in printed order.
- The chapter 1 title on its opening page is printed أهمية النشاط البدنى في حياة الإنسان, with a dotless ى in البدنى, although the contents list has البدني: keep it as printed.
- A chapter opens with two centred display lines, the ordinal (الفصل الثاني) and then the title (كرة القدم): each is its own ## heading, in that order.
- The book prints والأحاطة with the hamza above the alif — keep it, do not write والإحاطة.
- In شكل رقم (١) : ملعب كرة القدم the hand-drawn dimensions are printed sideways and most digits are broken: keep the legible unit م beside the marker ([غير مقروء] م), and never fill in a number from the known dimensions of a football pitch.
- Figure labels in this book write اصفر and ابيض without a hamza on the alif — keep them as printed.
- شكل (٤) (التمرير والتصويب) prints tiny numerals beside its player drawings: only ٢ and ١ are legible, the three in the lower row are blots — keep them as [غير مقروء] and never fill them in from the number sequence
- Page 37, figure (٦): the two corner labels under the court show م with a digit reduced to a speck — mark them [غير مقروء], never supply ٢ from the known rules of the game.
- Page 53 prints its two captions as شكل ( ) with an empty bracket and شـ (١٦) with the word cut short — do not add a number or complete the word.
- Page 53, signal ١٢ prints اليد مضرب — keep it, do not change it to a more expected phrase.
- Page 53 prints رميات حرات in signals ١٣ and ١٤ — keep it, do not change it to رميات حرة.
- The basketball referee-signal figures شكل (١٧) and شكل (١٨) print خطا and الخطا without a hamza on the alif — do not write خطأ there.
- In شكل (١٨) signal 28 prints أصابع with a hamza and signal 29 prints اصابع without one, and signal 29 reads بعضهما ببعضا — keep each as printed.
- Body paragraphs that open with a printed asterisk keep it as a literal character, written \* at the start of a separate paragraph, never as a Markdown bullet; only labels inside a figure become - bullets.
- A list item numbered with a single digit in brackets, such as (٢) الضربة الساحقة الخطافية :, printed at body size and regular weight is plain text, not a ### heading, even when it opens a page.
- The caption of شكل (٢٩ – ب) prints والذراع مفردة — keep it, do not write مفرودة.
- The caption of شكل (٢٩–جـ) prints الضربه with a final ه — keep it, do not write الضربة.
- Numbers drawn on players' shirts inside a figure are printed labels: list each one as a bullet under the caption, right to left, and mark a shirt number that cannot be read as [غير مقروء] instead of leaving it out.
- Figure شكل (٣٢) is printed sideways: its caption writes المرمي with a dotted ya while the hand-lettered labels inside the figure write المرمى without dots — keep each as printed.
- Most dimension labels in شكل (٣٢) are broken at native density: write one [غير مقروء] per label and never fill in the regulation handball measurements.
- Page 94 prints ضرية قصيرة (with ي), يوهم اللاعب منافسة (with ة) and على المتنافس إرجاع الكرة — keep all three as printed.
- Page 94, figure 51 legend: the first entry خط سير الضربة الساحقة has no printed number although the second is numbered ٢– — do not add ١–.
- Page 94, figure 51: the legend says الضربة الساقطة while the caption says الضربة المسقطة — do not unify them.
- A lettered sub-label at the margin, such as أ– الضربة القاطعة الأمامية : or ب– الضربة القاطعة الخلفية :, is plain text, not a ### heading, even when it is printed bold; the numbered line above it (٢–الضربة القاطعة :) keeps its ###.
- In scanned figure captions the zero ٠ can print as a very faint dot: the table-tennis footwork caption reads شكل (٦٠), not شكل (٦) — check the native-density crop before writing a one-digit figure number.
- A chapter opens with two centred display lines, the chapter number (الفصل السابع) and then the chapter title; both take ## on their own lines.
- The chapter 7 opener prints the title الألعاب الشعبية والألعاب الصغيرة, longer than the contents entry الألعاب الشعبية; keep the longer printed title.
- The book prints ونلفت الأنتباه إلى ان ممارسة هذه الألعاب يجب الايتسم بالشدة, with a hamza on الأنتباه, none on ان, and الايتسم as one word; keep all three.
- Page 110 prints وتفضى على درس التربية الرياضية (not وتضفى), وأن كان دورها (not وإن) and وعلىصاحبى with no space: keep all three.
- In the game diagrams the teacher label المعلم can be printed sideways beside a crossed circle: read it turned a quarter on the native-density crop, and do not list the crossed circle or the player shapes as labels.
- Page 112 prints «في مكانين بعيدين بعضهما» without عن — do not add it.
- In game diagrams with numbered players, write a number only when its own ink shows it; never fill a broken digit from the sequence, and do not list drawn symbols (circles, ⊗, squares) as labels.
- Page 125 prints إذا كان عدد المشتركين ٨ with no equals sign before ٨ — do not add one.
- Page 125 prints أوالفريق joined in item (١) and أو الفريق spaced in item (٢) — keep each as printed.
- An equation set right-to-left and written as one $$ run keeps its printed positions: the fraction printed on the left of the = comes first in the LaTeX, because the run renders left-to-right (page 125: the عدد المشتركين fraction first, the ن fraction second).
- Page 141 (شكل ٦٩) hand-letters برشلونه with a final ه and لوس أنجلوس without ي; keep both as drawn.
- Page 141 (شكل ٦٩) is a faded scan: never fill an ordinal, city or player count from the sequence or from known Olympic records; mark it [غير مقروء].
- In شكل (١٩) the small sideways dimension labels around the volleyball court are broken: mark each one that cannot be read [غير مقروء] and never fill in a value from the regulation volleyball measurements.
- Page 88 (أدوات تنس الطاولة) prints its caption sideways as شكل (١٤), out of sequence with the other table-tennis figures — keep ١٤, do not renumber it.
- Page 88 hand-letters المنضده with a final ه and no dots — keep it, do not write المنضدة.
- Page 88: the five dimensions around the table are broken at native density — write one [غير مقروء] per dimension and never fill in the regulation table-tennis measurements.
- In شكل (١٩) the label between the two arrows outside the end line has a filled-in digit and a clear م: write [غير مقروء] م, and do not choose between ٢ and ٣.
- Page 141 (شكل ٦٩), row ١٩٤٨ prints ٥٩ دولة: the ٩ looks like ٦ on the page render, so read it on the enlarged crop and do not write ٥٦.
<!-- observed:end -->
