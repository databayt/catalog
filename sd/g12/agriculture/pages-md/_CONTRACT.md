# Transcription contract — sd/g12/agriculture

You transcribe scanned textbook pages into Markdown. One input image, one output file.

Book: الإنتاج الزراعي والحيواني — Agricultural and Animal Production (sd curriculum, g12).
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

الإنتاج الزراعي · الإنتاج الحيواني · القطاع الزراعي والحيواني وآفاق المستقبل

Numbered section headings inside a chapter get `### `. The 27 lesson titles from the book's contents are ordinary `### ` candidates when printed as headings. Do not invent a heading for a page that has none, and do not promote a bold run-in label to a heading.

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
- Bold numbered lines of the form «١ / …» / «٢ / …» that enumerate the methods announced by the sentence above them are list items, not headings: keep them as bold lines (**…**), exactly as the adjacent «الخطوات :» label is kept. Only the book's own parenthesised numbering — ( ١-٤-٤ ) and the like, printed in red — marks a `###` section heading.
- In this book a numbered subsection line such as «١- التجفيف :» is printed bold on a line of its own, above its paragraph — transcribe it as a '### ' heading, not as a bold run-in label. Run-in labels in this book keep body text on the same line.
- Landscape tables in this book are printed rotated 90 degrees on a portrait page: restore them by rotating counter-clockwise, which is the direction that puts the start of the Arabic caption (جدول رقم) at the right and the caption above its table. After that rotation the physically bottom header band becomes the RIGHTMOST column, so it is Markdown column 1, and the years run across the header row.
- Never mark a whole rotated table [غير مقروء]: the digits are readable in the native-density tile crops and in tables-audit/<N>.right.webp even when the full-page render blurs them. A blanket illegible over a grid is a transcription failure, not a finding.
- Decimals with Arabic-Indic digits use the Arabic decimal separator ٫ (U+066B), not a Latin comma — e.g. ٣٫٥ ، ٥٫٥ in the fat-percentage rows.
- The dash inside table/figure references ( ٢–٣ ) and before question numbers (١– ، ٢–) is an en dash – , not a hyphen; spacing around it follows the print and varies line to line.
- The book prints الآنتاج (with madda) inside table headers where the body text prints الانتاج — transcribe each as printed, do not unify them.
- Decimal marks between Arabic-Indic digits are printed as the Arabic decimal separator: write ٫ (U+066B), never an ASCII comma ',' and never the Arabic comma '،' (e.g. ٧٤٫٥، ١٫٦٥).
- In table ( ٢-٥ ) on page 114 the fat row prints ٠٣ with no decimal mark where the column would suggest ٣٫٠ — transcribe ٠٣ as printed.
- The book title «الإنتاج الزراعي والحيواني» on the cover is not a chapter title: write it as a bold line (**…**), never as a # or ## heading.
- In the contents table on page 3 the row «التصنيع الغذائي» has no page number printed: leave its الصفحة cell empty, with no number and no [غير مقروء].
- A section line numbered with an ordinal word, such as «ثالثاً : الماء والرطوبة :», printed bold and larger than the body on a line of its own above its paragraph, is a '### ' heading, not a bold label.
- Ordinal lines of the form «أولاً : …» / «ثانياً : …» / «ثالثاً : …» / «رابعاً : …», printed bold black on a line of their own under a red parenthesised section heading, are bold lines (**…**), not ### headings.
- On page 10, item ٣, the book prints «ومن أيون الأمونيوم يعد تأكسده» with يعد where the sense suggests بعد — transcribe يعد as printed.
- The word «تقويم :» printed large, red and centred on a line of its own above the numbered questions is a section title: transcribe it as '### تقويم :', not as a bold line.
- Bold black lettered lines of the form «أ . …» / «ب . …» / «ج . …» / «د . …» that enumerate items announced by an earlier sentence (pages 16-17: «هناك اربع مشاكل تواجه الزراعة في السودان تتمثل في :») are list items, not headings: keep them as bold lines (**…**), even when the announcing sentence is on the previous page.
- Page 17 prints تكلفه المادة (with ه) and و يعزي ذلك (with ي) — transcribe both as printed.
- On page 27 the figure caption prints its colon with a space before it and none after — ( ١–٣ ) :الحوليات الصيفية — keep that spacing.
- When a figure is a grid of photos with a label under each, list the labels row by row from the top, the right-hand label of each row first.
- A lettered subsection line such as «أ – النباتات العُشبية المزهرة المعمرة :», printed bold on a line of its own above its paragraph, is a '### ' heading, the same as «١- التجفيف :».
- A lettered subsection line such as «ب- الشجيرات :», printed bold on a line of its own above its paragraph, is a '### ' heading, the same as the numbered form «١- التجفيف :».
- Labels under a grid of photos are listed right to left within each row, top row first: on page 30 the first label is الجهنمية, not ألمندا.
- On page 30 the body text prints المندا and رسوليا while the photo labels print ألمندا and راسوليا — transcribe each as printed, do not unify them.
- A lettered subsection line such as «جـ – الأشجار :» or «د – نخيل الزينة :», printed bold on a line of its own above its content, is a '### ' heading; the unlettered bold line «القيمة التنسيقية … :» stays a bold label (**…**).
- On page 31 the list «أمثلة لنخيل الزينة :–» prints no ١ before «النخيل الملوكي» although ٢، ٣ and ٤ follow — do not add the missing number.
- Bold black lines of the form «١ ) …» / «٢ ) …» that enumerate methods announced by the sentence above them (page 40: «ويتم انضاج الموز بطريقتين :») are list items, not headings: keep them as bold lines (**…**), even though each stands on its own line above a paragraph.
- Page 40 prints both الإنضاج (with hamza) and الانضاج / انضاج (without), and باضرار without hamza — transcribe each as printed, do not unify them.
- In table ( ١–١ ) on page 41 the البرتقال row prints ٠٣ under الدرجة المئوية — transcribe ٠٣ as printed, do not change it to ٣ or ٣°.
- An unnumbered line in larger bold type standing alone above its section, such as «عرض ثمار الفاكهة والخضر :», is a '### ' heading, not a bold label.
- An unnumbered, unlettered bold black line ending in a colon above a numbered list, such as «العوامل التي يجب مراعاتها في الخضر والفاكهة المعروضة :» on page 42, stays a bold line (**…**), not a '### ' heading, unless it is one of the lesson titles in the book's contents.
- The word «أسئلة :» printed bold red on a line of its own at the top of the shaded question box is a section title: transcribe it as '### أسئلة :', not as a bold line.
- On page 49, question ٣ («… وحفظ الأغذية بالتجميد») is printed without a closing full stop — do not add one.
- Slash-numbered lines printed in large RED type on a line of their own (pages 50-51: «١ / علم الصناعات الغذائية :» ، «٢ / المزايا الاقتصادية للصناعات الغذائية :» ، «٣ / خطوات إعداد الخامات …») are section headings: mark them '### '. The bold-line rule for «١ / …» applies to the ones printed in black.
- Section numbers put the chapter digit first, at the right: page 50 prints (١-٧) التصنيع الغذائي — write ١-٧, not ٧-١.
- Page 50, item ٥, prints «إضافة عن حاجتها» — keep عن as printed.
- A numbered line printed in red is a '### ' section heading even when its number is not parenthesised, e.g. «٣ / خطوات إعداد الخامات الغذائية لعمليات التصنيع و الحفظ :»; the black bold «١ / …» «٢ / …» steps under it stay bold lines (**…**), even when each has its own paragraph below.
- The book prints لآي سبب (with madda) on page 51 where لأي is expected — keep it as printed.
- The black bold slash-numbered steps «١ / …» to «٦ / …» under the red line «٣/ خطوات إعداد الخامات الغذائية لعمليات التصنيع و الحفظ» run across pages 51 and 52: keep each as a bold line (**…**), not a '### ' heading, even though each stands on its own line above a paragraph and the announcing line is on the earlier page.
- The black bold slash-numbered steps under the red heading «٣/ خطوات إعداد الخامات الغذائية لعمليات التصنيع و الحفظ :» (it opens on page 51; «٧ / الكبرتة :» and «٨ / السلق :» are on page 53) are bold lines (**…**), not '### ' headings, even when the red heading is on an earlier page.
- Page 53 prints «ملأ العلب» (not ملء) and «سلق الفاكهة بسبب فقد» (not يسبب) — transcribe both as printed.
- Unnumbered lines printed in large RED type on a line of their own (page 54: «من الصناعات الشائعة في السودان ما يأتي :» ، «صناعة المربات :») are section headings: mark each '### '.
- Page 54 prints «انواع الفاكهة» without hamza and «أنواع مختلفة» with it in the same sentence — keep each as printed.
- An unnumbered line printed in large red type on a line of its own, e.g. «عصائر الفاكهة والخضر :» on page 56, is a section heading: mark it '### ', not a bold line.
- A vitamin letter printed as a plain upright Latin capital, as on page 56, is written inline without LaTeX: فيتامين ( C ) and فيتامين ( A ), not $C$ or $A$.
- Page 56 prints «وإن تكون سليمة» with the hamza below the alef, and «هامان في علاج فقر الدم» — keep both as printed.
- An unnumbered bold line printed larger than the body, flush with the right margin and alone on its line (page 57: «عصير الفاكهة :» ، «خطوات تصنيع العصائر الطبيعية :») is a '### ' heading even though it is black; the smaller, indented bold line under it («أولاً : …») stays a bold line (**…**).
- Page 57 prints «والتي يشترط فبها ما يأتي» with ب — keep فبها as printed.
- Black bold ordinal lines «أولاً : …» ، «ثانياً : …» ، «ثالثاً : …» on pages 57 and 58 are the steps announced by the heading «خطوات تصنيع العصائر الطبيعية :»: keep each as a bold line (**…**), not a '### ' heading, even though each stands on its own line and the announcing heading is on the earlier page.
- Page 58 prints «وعادة يسبق عملية العصر واحدة أو أكثر من العمليات الآتية» — do not add a second عملية before واحدة.
- Black bold unnumbered labels on a line of their own, such as «والحلوى نوعان :» and «المكونات الأساسية :», and the «أولاً : …» lines that enumerate the types announced just above them, stay bold lines (**…**), not headings; the red unnumbered title «صناعة الحلوى :» above them is a '### ' heading.
- Black bold lines that are indented from the right margin (page 61: «طريقة صناعة الحلوى البلدية :» ، «ثانياً : طريقة صناعة الحلوى الجافة :») stay bold lines (**…**); a larger bold line flush with the right margin («المكونات الأساسية للحلوى الجافة :») is a '### ' heading.
- Page 61 prints a degree sign on both ends of its temperature ranges: write ( ١٤٩°–١٥٢°م ) and ( ١١٠°–١٥٢°م ), and do not drop the first sign.
- A bold ordinal title standing alone on its line, such as «ثالثاً : صناعة الحلوى الطحنية :», with its body text starting on the next line, is a section heading: transcribe it as a '### ' heading, not as a bold line.
- The book prints أما (hamza above) in «أما مختلطة ... أو تكون» where إما is meant — keep أما as printed.
- Table ( ٢–١ ) on page 68 has no ١٩٩٩ column (the years go from ١٩٩٨ straight to ٢٠٠٠), while table ( ٢–٢ ) on the same page has one — do not add the missing year.
- The row label in table ( ٢–١ ) on page 68 prints الأدني with a dotted final ya, and الانتاج without a hamza where the caption prints الإنتاج — keep each as printed.
- The book prints الف جنية سوداني (no hamza on الف, dotted ة on جنية) on page 69 — keep both spellings as printed.
- A parenthesised section number such as ( ٢ – ١ ) on page 70 is printed in bold black, not red; when it stands on a line of its own above its paragraph it is still a '### ' heading.
- Numeric ranges in body text read right to left: type the number printed on the right first (( ٩٠٠–١٠٠٠ ), as in ( ٦٠٠ – ٨٠٠ )), never the visual left-to-right order.
- The digits of a decimal run left to right even inside Arabic text: a printed ٣٫٥ is typed ٣ then ٫ then ٥; do not reverse it to ٥٫٣.
- On page 73 the body text prints «بقرة جبرسى» with ب while the caption of figure ( ٢ – ١٧ ) prints «بقرة جيرسى» — transcribe each as printed.
- Number ranges in this book run right to left: the rightmost printed number comes first in the Markdown, and a percent sign belongs to the number it is printed beside, e.g. ( ٥٫٥–٦٪ ).
- The book sometimes prints the noun الرعي / المراعي with an undotted final ى (وعند رعى الحيوانات ، الرعى المطلق ، المراعى الطبيعية) beside the dotted form on the same page — transcribe each occurrence as printed, do not unify them.
- Lettered labels printed bold on a line of their own, such as «أ / تقدير الدهن :», «ب/ …» and «ج/ …», and the label «نشاط :», are bold lines (**…**), not plain text and not headings.
- On page 91 the density of the sulphuric acid is printed ١٫٨١٥ and that of the amyl alcohol ٠٫٨١٢: the digit before the decimal mark differs between the two, so do not carry one over to the other.
- On page 91 the total-solids formula is printed قراءة اللاكتومتر المعدلة + ٠٫١٤ ( الوزن النوعي ) + ١٫٢ ( نسبة الدهن في اللبن ) with no division sign and no multiplication sign — transcribe it as printed.
- The book writes انبوبة and أنبوبة, with and without the hamza, on the same page — transcribe each as printed, do not unify them.
- The dash-numbered bold line («١– التبريد في صهاريج :») is a '### ' heading even when the sentence above it announces a list of methods («… هي :»); only the slash form «١ / …» stays a bold line.
- The book prints هياة (not هيئة) on page 94 — keep it as printed.
- Temperatures in this book print a raised ring between the digits and م: write it as the degree sign ° (U+00B0), e.g. ٦٣°م, never as the ordinal indicator º (U+00BA).
- On page 96 the book prints «أعداد كثير من أنواع» and «فتكون الجبن المنتج جيدة» — keep both as printed, do not fix the agreement.
- A run of Latin letters inside an Arabic line is written in its printed left-to-right order, e.g. the vitamins on page 98 are ( C ,A, B١ ) — do not reverse it to start from the right.
- Page 109 prints الطوحال with a و after the ط where the standard spelling is الطحال — transcribe it as printed.
- A lettered subsection line such as «أ) الماء :» or «ج) الدهون : (Fats) :», printed bold on a line of its own above its paragraph, is a '### ' heading, the same as the numbered «١- التجفيف :» form; a line in regular weight such as «البروتينات الليفية : ( Myofibrillar proteins ) :» stays plain text.
- The book spells hemoglobin both الهيموقلوبين and الهيموجلوبين, even within one paragraph — transcribe each as printed, do not unify them.
- The black bold lettered lines «أ ) الماء :» to «هـ ) المعادن والأملاح :» on pages 114-115 are items announced by «من الجدول يتضح أن :»: keep them as bold lines (**…**), not '### ' headings.
- Page 115 opens a bracket before Glycogen and never closes it, and prints the chlorine symbol as ( C l ) with a gap — do not add the bracket or close the gap.
- Page 115 prints the glycogen range as ( ٠٫٥– ١٫٣٪): the upper value is ١٫٣, not ٣٫١.
- Page 115 prints عدَد (fatha, no shadda) in question ٢ and «تصنف البروتينات اللحم» in question ٤ — transcribe both as printed.
- On page 117 the book prints المايوسيين (two yaa), البطئ, and اثناء الطبخ beside أثناء المضغ — keep each as printed, do not unify or correct them.
- The label «أسئلة :» that opens a shaded question box is printed in red but carries no section number: keep it as a bold line (**أسئلة :**), not a ### heading.
- The book spells myoglobin both ميوجلوبين and مايوجلوبين, sometimes on the same page — transcribe each as printed, do not unify them.
- On page 121 the question box prints «النظام الرعوى» with an undotted final ى while the body text prints «النظام الرعوي» — transcribe each as printed, do not unify them.
- A bold ordinal line such as «أولاً : السموم الذاتية :» / «ثانياً : …» / «ثالثاً : …» printed on a line of its own above its own paragraph is a numbered subsection line: transcribe it as a '### ' heading, not as a bold line.
- On page 135 the book prints «إلا بعض مضي زمن طويل» (بعض, not بعد) and «إلا ان استعماله» (ان without hamza) — transcribe both as printed.
- Ordinal lines such as «أولاً : …» and «رابعاً : …» printed in bold black on a line of their own are bold lines (**…**), not ### headings; the ### heading is the red parenthesised number above them.
- In section ( ٢-١٣-٧ ) the bacteria listed under «أولاً : الجراثيم :» are numbered bold lines whose separator varies: «١/ …», «٢/ …», then «٣ : …». Keep all of them as bold lines (**…**), not headings, and keep each separator as printed.
- Page 137 prints مكافحه with a final ه, and prints السالمونيلية in the item title but السالمونيلا in the body — transcribe each as printed, do not unify them.
- On page 138 the book prints بألام with a hamza, not بآلام with a madda — keep it as printed.
- A bold black line of the form «٢ / دودة لحم الخنزير :» stays a bold line (**…**), not a ### heading, even when no sentence directly above it announces the list.
- On page 140 the book prints «ثلاثة آلف قطعة» without the second alef — transcribe آلف, not آلاف.
- The «٣ / …» and «٤ / …» lines that name diseases (e.g. «٣ / دودة السمك :») follow the same rule as the other «N / …» lines: bold line, not a '### ' heading, even though a full paragraph follows on the next line.
- Two-year spans such as ٩٢ / ٩٣ are written in right-to-left reading order, the year printed on the right first, with a space on each side of the slash: without the spaces the digits render left-to-right and the two years appear swapped.
- In table ( ٣–١ ) on page 145 the first row label prints عدد ألأنعام with a hamza on both alefs — keep it, do not write الأنعام.
- In table (٣–٢) on page 147 the last two year columns are both headed ١٩٩٥ although the caption runs to ١٩٩٦م — keep ١٩٩٥ twice, do not change the last one to ١٩٩٦.
- On page 148 the book prints «الدول الأجنية» without the ب, while the next paragraph prints «الأطماع الأجنبية» in full — transcribe each as printed.
- The exercise title «تمرين :», when printed in red bold on a line of its own above the numbered questions, is a heading: transcribe it as '### تمرين :', not as plain text.
- The decimal separator between Arabic-Indic digits is drawn as a small low stroke that resembles the letter ر (e.g. ٣٫٦ مليون) — write ٫ (U+066B), never the letter ر.
- In section numbers such as (١-٣) the chapter number is the rightmost digit in the print: type it first, (١-٣) and not (٣-١).
- Quranic verses carry only the vowel marks the print shows: page 23 prints مَاء without tanween and أَءِلَهٌ without a dagger alef — do not complete them from the mushaf.
- On page 26 the print breaks the paragraph mid-sentence between «السماد البلدي المتخمر» and «والمتحلل تحللاً كاملاً», and leaves a dangling dash in «أراولا –.» — keep both as printed.
- Run-in labels such as «الري :» and «التسميد :» print the word bold and the colon in the regular weight: write **الري** : with the colon outside the bold.
- On page 66 the last paragraph prints «٦ مليون طن إحصاءات وزارة الثروة الحيوانية الخرطوم» with no حسب before إحصاءات — do not add it.
- On page 83 the body prints «مصادر الطاقة المركرة» with ر in place of ز, while the heading above it prints المركزة — transcribe each as printed.
- On page 83 the body prints «فيضانات الآنهار» with madda, not الأنهار — transcribe it as printed.
- On page 126 the last line prints «هناك أنواعاً من» (accusative) — keep أنواعاً, do not correct it to أنواع.
- Where the print stretches a word with a kashida only to justify the line (يستعمـــل on page 129), write the plain word with no tatweel characters: يستعمل.
- The book prints «تعزي لتلوث المياه» with a dotted ya where «تعزى» would be expected (page 130) — transcribe «تعزي» as printed.
- The book prints the year mark م after some years and omits it after others, even within one paragraph (page 144: ١٩٩٧ and ٩٠ / ٩١ without it, ١٩٩٧م and ٩٠ / ٩١م with it) — write م only where it is printed, never add it for consistency.
- In table ( ٢–١ ) on page 68 the last row label prints عدد ألأبقار with a hamza on both alefs — keep it, do not write الأبقار.
<!-- observed:end -->
