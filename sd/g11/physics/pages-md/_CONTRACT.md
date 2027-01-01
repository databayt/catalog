# Transcription contract — sd/g11/physics

You transcribe scanned textbook pages into Markdown. One input image, one output file.

Book: الفيزياء — Physics (sd curriculum, g11).
Language: ar (RTL — right-to-left). Terms printed in another script stay inline, in place, as printed.
Printed book page = PDF page number − 6.

## For each page N you are assigned

1. Read the image `pages/<N>.webp` (relative to the book directory). Read the image BEFORE anything else.
2. Write the transcription to the output file your caller names (normally `pages-md/<N>.md`).

## The rules

**Transcribe. Do not correct, normalize, modernize, translate or summarize.** Reproduce what is printed, including the book's own digits exactly as they appear (Arabic-Indic ٣٤، ١٠٠٠ stay Arabic-Indic; Latin digits stay Latin). Do not fix the book's spelling or punctuation. Do not add explanation, notes or commentary of your own.

**Do not repair the book.** Printed books contain real errors: wrong figure numbers, reversed dates, non-standard spellings, mismatched labels. Transcribe them as printed. Cross-referencing another page to "establish" the right value is out of scope and produces a file that disagrees with the scan. If you notice an apparent error, transcribe it as printed and say so in your final status line. Never silently fix it. The cases already observed in THIS book are listed at the end of this contract — every one of them was "corrected" by a transcriber once and had to be reverted.

**Never guess.** If a word or span is genuinely illegible, write `[غير مقروء]` in its place. If a whole page is unreadable, write `[غير مقروء]` and nothing else. Plausible-looking invented text is the single worst failure here: it is undetectable later. Marking uncertainty is always the correct choice and is never penalised. A later pass re-reads illegible spans from a higher-resolution crop; it can only do that if you marked them.

**Reading order.** Follow the logical reading order of the page: right to left, top to bottom. On a two-column layout the right column is read fully before the left. Never interleave columns.

**Headings.** These are the book's 3 chapter titles. When a line on the page is one of them, or clearly a chapter opener, mark it `## `:

الميكانيكا · الديناميكيا الحرارية · الاهتزازات والموجات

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
- On a unit opener the small line الوحدة الأولى above the title is plain text; only the chapter title itself (الميكانيكا) takes ## .
- On a فصل opener page the two centred lines (الفصل الأول and its title, e.g. الحركة الدورانية) each take ###; the coloured margin labels ما الذى ستتعلمه في هذا الفصل؟، الأهداف:، الفكرة العامة:، الأهمية:، المفردات الجديدة: are plain text lines, never headings.
- PDF page 8 prints الزخم الزواي (not الزاوي) in the الأهمية box — keep it.
- The book writes إستقرار with a hamza under the alif, and mixes الذى / التى / فى with التي / في on one page — keep each as drawn.
- On PDF page 12 the linear velocity symbol is drawn as the Greek nu (ν), not a Latin v: write ν in text and \nu in math there, and check the glyph on the crop on other pages.
- PDF page 12 prints الإزحة (example 1) and الدروان (the Δt line), and spells المتجهة also as المتجهه: keep each occurrence as printed.
- PDF page 12 prints the unit of seconds as a capital ( S ) on the Δt line but a small s in rad /s and m /s: keep both as printed.
- The book prints زمن حدوث الدروان (for الدوران) in the definition line of Δt — keep الدروان.
- A lettered section title such as (C) التسارع الزاوي that stands alone on its line takes ###; a lettered label whose definition continues on the same line, such as (B) السرعة الزاوية المتجهه ( ω ) : هي التغير, is a run-in label and stays plain.
- PDF page 15 prints the motion equations with mixed symbols: ν = ν₀ + αt, θ = ω₀τ + ½αt², s = ν₀τ + ½αt², ω² = ω₀² + 2αt, ν² = ν₀² + 2ax — keep α, τ and t exactly where they are printed.
- PDF page 15 prints إذا كان المسافة (not كانت) — keep it.
- A lettered section title printed alone on its own magenta line, such as (D)التردد الزاوي : on PDF page 15, takes ### .
- The coloured line تقويم ذاتي: is larger than the body and titles an exercise set, so it takes ### even though it sits at the right margin; الحل : and مثال (7): stay plain run-in labels.
- Printed page 11 (PDF page 17) drops π from 40 rad/s in example 7 and from the answers 40rad /s and 100rad, and prints السرعة الزاية, a linear speed in rad /s and a frequency in rad/s; keep all of them as printed.
- The book prints زراعها with ز in the definition of عزم القوة (PDF page 18) although it writes ذراع elsewhere on the same page — keep each as printed.
- In symbol definition lists (symbol ≡ Arabic definition) write the ≡ outside the math run, as in `$\tau$ ≡ العزم`, so it stays between the symbol and its definition as printed.
- PDF page 20, example 9: the pivot point is printed as the digit 0, in the body (0) and in the figure label, while example 8 on the same page prints the letter O — keep each as printed.
- PDF page 20, example 9: the angles 150 and sin30 are printed without a degree sign — do not add one.
- On PDF page 21, the bold magenta lines standing alone at the right margin (تقويم ذاتي :، محصلة العزوم (عزم مجموعة قوى) :) are headings: write them with ### and keep the printed colon.
- PDF page 21 prints both إتجاه (with hamza, exercise 3) and اتجاه (without, last paragraph), and أحسب with hamza: keep each as printed.
- The second figure on PDF page 21 prints α= 30 without a degree sign: do not add °.
- Exercise 2 on PDF page 21 asks for the moment about النقطة B although the figure applies the force at B: keep B and the printed answer 60√3 KN.m.
- Page 22, example 11 prints 8 + 1.5 + 1 = 8.5 Nm: keep the plus before 1 and the result 8.5, do not change the sign or the total.
- Page 22, example 10 prints ووحدد with two waws: keep both.
- The self-assessment label تقويم ذاتي : is printed in colour at the right margin, not centred and not numbered — write it as plain text, never as a ### heading.
- Page 23 prints ووحدد with a doubled waw and الي (not التي) in الي يجب إضافتها — keep both as printed.
- PDF page 25 prints «I ≡ عزم القصور الذاتي الخطي» in a section titled «عزم القصور الذاتي الدوراني»: keep الخطي.
- PDF page 25 prints «يتناسب عزم القصور الذاتي تناسبا طردياً مع سرعة الجسم وكتلة الجسم»: keep سرعة, and keep تناسبا without tanwin.
- PDF page 25 prints «بقوة معينه» and «توزيع الكتله» with a final ه: do not change it to ة.
- The coloured labels تقويم ذاتي:, مثال ( N ) and الحل : at the right margin are run-in labels: write them as plain lines, never as ### headings.
- Dotted answer lines are stored in right-to-left order: the group of dots nearest the right margin, or nearest the question's last word, comes first in the file.
- The book sometimes prints ه for a final ة (مصمته، الطاقه), even beside the correct spelling on the same page — keep each occurrence as printed.
- PDF page 28: the moment-of-inertia equations for the hollow sphere (item 3) and the hollow cylinder (item 4) both print the factor 2/5; keep \frac{2}{5}, do not change it to 2/3 or 1/2.
- PDF page 28: item 1 prints عل مستواها (not على); keep it.
- Page 29, example 15 prints 25rod/s, ω = L/1 (digit 1, not I) and 50Kg.m/s²; keep all three as printed.
- Page 29, example 15 prints the first part as – السرعة الزاوية with no أ before the dash, though the second part is ب–; do not supply the letter.
- Page 29 prints مصمته with ه in the question of example 14 and المصمتة with ة in the bracket after it; keep both spellings.
- PDF page 30 prints متزنا without tanwin in condition 1 and متزناً in condition 2, joins محورمعين, and writes إتزان / لإتزانه with a hamza beside الاتزان without one — keep each as drawn.
- A magenta section title alone on its line and larger than the body, such as شروط الاتزان الميكانيكي : or الاتزان الدوراني والانتقالي : on PDF page 30, takes ### even though it sits at the right margin; an example label such as مثال: كتاب على طاولة : stays plain.
- PDF page 31: the coloured lines عارضه في حالة توازن دوراني :، مركز الكتلة : and تحديد موقع مركز الكتلة لجسم ما: are body-size, unnumbered and at the right margin; write them as plain text, not ### headings.
- PDF page 31 prints both عارضة and عارضه / العارضه, both إتزان and اتزان, and the unspaced لايكون and هونقطة: keep each as printed.
- PDF page 33: both parts of the solution are lettered أ- (على محور X and على محور Y); do not change the second to ب-.
- PDF page 33: the Y_CM formula prints m_1 x_1 + m_2 x_2 + m_3 x_3 in the numerator; keep x, do not change it to y.
- PDF page 33: the figure labels print m_1 with a small m but M_2 and M_3 with a capital M; keep each as printed.
- PDF page 34 prints يفصل بينه مسافات متساوية (not بينها) in exercise 2 — keep it.
- PDF page 34 prints 3Kg with a capital K in the text and 3kg in the figure, and the label Xcm beside distances in m — keep each as printed.
- The book sometimes prints dammatan where a single damma is expected (يٌعد، تٌعرف), even beside a correct يُعد on the same page: keep each as drawn.
- A summation sign (Σ F = 0، Σ τ = 0) is written \sum inside one math run with its expression, not \Sigma.
- In the collision example on PDF page 36 the figure prints a raised dash on the velocities before the collision as well as after it, while the solution puts it only on the velocities after: keep the dash exactly where each is printed.
- PDF page 37 prints دفعًاً with two tanwins, مما يؤدي إلا تغير (not إلى), المتجهه with ه, and مساوياً في المقدار ومعاكس (not ومعاكساً): keep each as printed.
- PDF page 37 prints تعتبرهذه, أوزاد, يعتبرالدفع, التصادم .أمثلة and نفسها.لذلك without the expected space: keep them joined as printed.
- The magenta title مفهوم الدفع : on PDF page 37 stands alone on its line, slightly larger than the body, and takes ### even though it sits at the right margin.
- PDF page 38 prints قانون نيون الثاني (not نيوتن) and تأثير القوي (not القوى or القوة) — keep both.
- PDF page 38 prints the lesson title نظرية الدفع الزخم : without the dash that the contents page has; keep it without a dash and mark it ###, because it is a lesson title from the contents.
- PDF page 38 prints أُثر with a damma twice and joins تفسرعلى and التغيرفي — keep each as printed.
- The book prints نستنج (one ت) for نستنتج on PDF page 39 — keep it as drawn.
- On PDF page 39 the acceleration unit is printed m/s2 with a baseline 2 in one line and $m /s^2$ with an exponent in another — keep each as drawn.
- On PDF page 39 example 5 prints $m (v_1 - v_2)$ although the next line substitutes $(v_2 -0)$ — do not swap the subscripts.
- PDF page 41: the cyan body-size lines يتأثر التصادم الحاصل بين جسمين بـ .، من الأمثلة على التصادمات :، خصائص التصادم : and الارتداد Recoil: are run-in labels; write them as plain text, not ### headings.
- PDF page 41: the label يتأثر التصادم الحاصل بين جسمين بـ . ends in a full stop before its list; do not change it to a colon.
- PDF page 42 prints للعازات with an undotted ع where للغازات is meant, and joins القفزنقوم, ومؤشرإيجابي and هومقياس: keep each as drawn.
- On PDF page 42 the equation m_1ν_1f = m_2ν_2f has no minus sign, and the worded fraction for معامل الارتداد puts ارتفاع السقوط over ارتفاع الارتداد with no root sign, opposite to √(h_f/h_i) beside it: do not add the minus, the root, or swap the fraction.
- Where the velocity symbol is drawn as a Greek-style ν, as in the equations on PDF page 42, write \nu; the choice between \nu and v is not a difference in content.
- PDF page 43 (printed ٣٧): the coefficient of restitution example prints $\sqrt{\frac{h_f}{h_f}}$ with the subscript f both above and below; keep it, do not change the lower one to $h_i$.
- PDF page 43 (printed ٣٧): the given line prints $\nu_{1\,f} = 15$ with no minus while the substitution prints (–15); keep both as printed.
- PDF page 43 (printed ٣٧): the velocity symbol in the equations is drawn as Greek nu; write \nu there, not Latin v.
- The coloured margin label تقويم ذاتي : on PDF page 43 is body size like مثال : and الحل :; write it plain, not as a heading.
- PDF page 44 (printed ٣٨): the velocity symbol is drawn as Greek nu; write \nu there, not Latin v.
- PDF page 44 (printed ٣٨): the momentum equation prints f and i at full size on the baseline after $\nu_1$ and $\nu_2$; do not turn them into subscripts.
- PDF page 44 (printed ٣٨): واالثانية is printed with a doubled alif; keep it.
- PDF page 44 (printed ٣٨): the last bullet under the inelastic collision prints ≠ between the two momentum (كمية الحركة) sums, although the text above says momentum is conserved; keep the ≠.
- Two symbols listed inside an Arabic sentence with an Arabic comma are separate math runs in right-to-left order, the rightmost printed first ($m_2$ ، $m_1$), with the comma outside the math.
- On PDF page 45 the velocity symbol is drawn as Greek nu (serif on the left arm only, hooked right arm): write it $\nu$, not Latin v.
- PDF page 45 prints الصلادم (for التصادم) and كلتها (for كتلتها): keep both spellings.
- PDF page 45 prints the after-collision kinetic-energy bracket without the 1/2 factors that the before-collision bracket has: do not add them.
- On PDF page 45 the final velocity is printed with f on the baseline (νf) in the text and equations but as a subscript in example 7 (ν_f): keep each as drawn.
- PDF page 46 (printed ٤٠) prints F= 2m×10^5 N with an extra m, and a stray subscript 1 after the closing bracket of [2.5 – (– 4.5)]: keep both.
- PDF page 46 (printed ٤٠): the result line of the train example prints $\nu_2^{-}$ although the lines above it print $\nu_f^{-}$; do not unify them.
- PDF page 46 (printed ٤٠) prints غيرمحفوظة joined in all six table cells, while the header prints غير المرن with a space: keep each as drawn.
- PDF page 47 prints محفوظه (final ه, not ة) in question 2 item ج and مايجري as one word in the propulsion paragraph — keep both.
- Where the velocity symbol is drawn as Greek nu (ν: hooked left stroke, no serif on the right stroke), as in the rocket momentum equations m₁ν₁ = m₂ν₂, write \nu and do not change it to a Latin v; settle the glyph on the native-density crop.
- The book prints some squared units with a full-size 2 on the baseline (m/s2، rad/s2) and others with a raised exponent (rad /s²), even on one page — keep each as drawn, never raise or lower the 2.
- The chapter exercises (تقويم الفصل) print يتتناقص with a doubled ت — keep it.
- On some figures the white patch behind a label covers part of the caption (PDF page 53: the label d hides the figure numbers); never fill the hidden number in from the body text.
- The book prints الاَلي with a fatha on the alif where a madda is expected (PDF page 53, الحاسب الاَلي); keep it as printed.
- PDF page 54 (printed ٤٨): the Newton equation prints a full-size 2 in the denominator s2 and drops /s^2 from 10^5 g.cm, and the joule equation ends with a stray 1 after erg; keep all three.
- PDF page 54 (printed ٤٨) prints الإزحة once, in the line that defines d, and الإزاحة elsewhere; do not unify them.
- PDF page 54 (printed ٤٨) prints هوكمية, أوإستقامة, لاتوجد and Dynamicsوالتي with no space; keep them joined.
- PDF page 55, case 2 prints يكون الشغل سالياً (with ya, not سالباً) and example 2 prints أثرت علية (with ta marbuta, not عليه): keep both as printed.
- PDF page 55, cases 1 and 2 print إذا كانت followed by an empty gap where an angle value would be expected: supply nothing and do not mark it illegible.
- Bold coloured lines at the right margin that end in a colon and carry no section number (تذكر:، مثال (1):، حالات خاصة للزاوية (θ) ... :) are run-in labels: write them plain, without ###.
- Page 57, example (4): the work result is printed 360√3 N, with N and not J; keep N.
- PDF page 59 (printed ٥٣): item ب prints تبذلة with ة, and item د prints عليى; keep both.
- PDF page 59 (printed ٥٣): the three path parts are printed right to left as $\Delta d_3$ ، $\Delta d_2$ ، $\Delta d_1$; keep that order, do not count up from 1.
- PDF page 63 prints الاحكتاك (letters transposed) in «ضد قوة الاحكتاك», while الاحتكاك is spelled normally elsewhere on the page — keep each as printed.
- PDF page 63 prints $w_{net} + \Delta K.E+W_{fk}$ with a plus sign after $w_{net}$ where an equals sign would be expected — keep the plus.
- The symbol for work is printed both as lowercase w (bold, as in $w_{net}$) and as capital W on the same page — keep the case of each occurrence as drawn.
- Example 8 (the 2000Kg car) prints (200)(20)² in part أ, and (20) for a distance the question gives as 50m in part ب — keep both numbers.
- Example 8 prints ساوي 4000N (not يساوي) and the unbalanced bracket -80000) — keep both.
- Worked solutions can print an = with nothing after it before an arrow (= →) — keep the =, supply no value and no illegible marker.
- PDF page 67: the work relation prints the integral of Kx.dx with no minus and then W = - 1/2 kx^2; do not add the missing minus.
- PDF page 67: the spring constant is printed both K and k; keep each as printed.
- PDF page 67 prints both قوة الارجاع and قوة الاسترجاع, and both إستطالة and استطالة; do not unify them.
- PDF page 67: the magenta line شغل قوة الارجاع ( restoring force) : is a run-in label, not a lesson title from the contents; write it plain, without ###.
- PDF page 68: the first equation prints no = between kx^2 and the second – 1/2; do not add one.
- PDF page 68 prints نتسال, الطاقة الكامنةU( ) with the U outside the empty brackets, and تغيرموضعه with no space; keep each as printed.
- PDF page 68: طاقة الوضع المرونية : takes ### because it is the contents lesson طاقة المرونية under a longer name; الطاقة الميكانيكية : is not a contents title and stays plain.
- The title تقويم الفصل : is listed in the book's printed contents and stands alone on its line: it takes ###, unlike the margin label تقويم ذاتي :, which stays plain.
- PDF page 69 (printed ٦٣) prints g =9.8 /s² and g =10 /s² with no m before the slash: keep both, do not write m/s².
- PDF page 69 (printed ٦٣) prints 120Kgوبزمن, النهائية3m /s and لمسافةعمودية without a space, and وبزمن قدرة with ة: keep each as printed.
- PDF page 72: the small line الوحدة الأولى – الفصل الثالث above the title is plain text; only الموائع takes ## .
- PDF page 72 prints a stray tanwin after the full stop that ends the الأهمية box (المختلفة.ً): keep it.
- PDF page 72 prints قوي التلاصق beside قوى التماسك, قاعدة بيرنولي beside معادلة برنولي, السطحى beside السطحي, and فى beside في: keep each as drawn.
- PDF page 72: the last objective opens with توظيف, not توظّف, and المفردات الجديدة lists الكثافة twice: keep both.
- PDF page 74 (printed ٦٨) prints the name of ρ as (roh); do not change it to (rho).
- PDF page 74 (printed ٦٨) prints تكتب على الصور : ; do not change it to الصورة.
- PDF page 74 (printed ٦٨) prints the degree mark after the C, as 4C^o and 20C^o; do not move it before the C.
- Page 75, density table: the Gold value is printed 19.30 0 with a gap before the last zero, and the fourth substance is spelled Sliver — keep both.
- Page 75: the density of water is printed $P_w = \frac{1mg}{cm^3} = 1000\ kg/m^3$, with P and mg — do not change them to ρ or g.
- PDF page 77 (printed ٧١) prints the density result as 70 0kg /m^3 with a gap before the last zero; do not close it up to 700.
- PDF page 77 (printed ٧١) prints ωL = ρ.g with L on the baseline, not as a subscript, although ω_L is a subscript in the equation above; keep each as printed.
- PDF page 77 (printed ٧١) prints a stray equals sign in 0.001m^3 ,=w=7N; keep it.
- PDF page 77 (printed ٧١) prints انخفاض كثافها and لسائل حجمة; do not change them to كثافتها or حجمه.
- PDF page 79 (printed ٧٣): الضغط في الموائع: is a lesson title from the contents; mark it ###, although the contents page gives it as page ٧٤.
- PDF page 79 (printed ٧٣) prints القوه المؤثره with ه in the definition of pressure and القوة المؤثرة with ة earlier; do not unify them.
- PDF page 79 (printed ٧٣) prints عند وضع مكعباً, انها مواد, كما هى and أي شئ; keep each as printed.
- PDF page 80 (printed ٧٤): وحدات قياس الضغط: is a coloured margin label, not a contents title; write it as plain text, not a ### heading.
- PDF page 80 (printed ٧٤) prints 1P.A, toor (but torr in the label), mmhg and 1Pasi; do not change them to Pa, torr, mmHg or psi.
- PDF page 80 (printed ٧٤) gives the year of the barometer as 1674; do not correct it.
- PDF page 80 (printed ٧٤): example (٥) prints قدمية and gives no value for the area in لمساحة من الجليد; do not correct the word or supply 0.05 from the solution.
- PDF page 80 (printed ٧٤) prints المؤثرعلى, 500Nعلى and باعتبارنفس with no space; keep each as printed.
- PDF page 81 (printed ٧٥) prints عجلة الجاذية with no ب; do not change it to الجاذبية.
- PDF page 81 (printed ٧٥) prints Aوكثافة with no space, and both الاناء and الإناء; keep each as printed.
- PDF page 81 (printed ٧٥): the coloured margin lines ضغط السائل: and الضغط عند نقطة داخل سائل : are not contents titles and stay plain.
- PDF page 82 (printed ٧٦) prints P = phg and P = P_o + phg with a Latin p, although ρgh is printed with ρ elsewhere on the page; do not change the p to ρ.
- PDF page 82 (printed ٧٦) prints الضغط P1 in part أ with the 1 on the baseline, not as a subscript; keep it.
- PDF page 82 (printed ٧٦): حساب الضغط الجوي : is a coloured margin label, not a contents title; it stays plain.
- PDF page 84 (printed ٧٨) prints الضغط الذي يبذلة with ة in items i and ii; do not change it to يبذله.
- PDF page 84 (printed ٧٨) prints إفترض, أرتفاعات and إتجهنا with a hamza, لايرتبط with no space, and (رقم1، رقم2،رقم 3 ) with uneven spacing; keep each as printed.
- The book prints Boyles Law without an apostrophe; keep it.
- The book sometimes prints two words with no space between them (الحرارةالتي، الغازالمثالي); keep them joined.
- Section titles numbered أولا : or ثانيا : that stand alone on their line (PDF pages 85 and 86) take ###; the margin label تقويم ذاتي : stays plain.
- PDF page 86 (printed ٨٠) prints a blank gap after يتقلص بمقدار, with no value: do not supply one and do not mark it illegible.
- PDF page 86 (printed ٨٠) prints 0C^o with the degree mark after the C, (o_2) with a lowercase o, and Charles – Gay Lusac’s Law with one s in Lusac: keep each as printed.
- PDF page 86 (printed ٨٠) prints تشارلز in the heading and شارلز in the body, and كميه beside الكمية: do not unify them.
- PDF page 87 (printed ٨١) prints درجة الحرارة إلى C with no number before the C; do not supply –273.
- PDF page 87 (printed ٨١), figure 7: keep الصفر المطق, درجة المطلقة ( اللكلن] with its mismatched brackets, and طرردي with two ر, each as printed.
- PDF page 87 (printed ٨١) prints قانون شارلز in the body but قانون شارل in figure 7 and in the label تطبيق قانون شارل; do not unify them.
- PDF page 87 (printed ٨١): الصيغة الرياضية للقانون : and تطبيق قانون شارل في الحياة الواقعية: are coloured margin labels, not contents titles; write them plain, without ###.
- PDF page 88 (printed ٨٢): تقويم ذاتي : and قانون أفوكادروAvgadro’s Law : are coloured margin labels, not contents titles; write them as plain text, not ### headings.
- PDF page 88 (printed ٨٢) prints Avgadro’s Law with no first o and no space after أفوكادرو; do not correct it to Avogadro’s.
- PDF page 88 (printed ٨٢): example (11) prints the result as 520cm^3=0.520 lit; do not correct it to 480.
- PDF page 88 (printed ٨٢): example (12) prints the second volume as 17 lit, 21 lit and 16 in three places, and T_2 = V_2 × V_1/T_1 before 340/32; do not reconcile them.
- PDF page 88 (printed ٨٢) prints مالحجم, عينه من الغاز, سخنت إلى = 627C^o and منً الغازات; keep each as printed.
- PDF page 88 (printed ٨٢) names the law قانون شارلز in the examples and قانون تشارلز in the Avogadro paragraph; do not unify them.
- PDF page 89 (printed ٨٣) prints = directly before ∴ in the solution of مثال ( 13); keep both signs.
- PDF page 89 (printed ٨٣) prints إفترض, إزداد, إنتقاص and إستنتاج with a hamza; keep each as printed.
- PDF page 89 (printed ٨٣): قانون الغاز المثالي The Ideal Gas Law is a coloured margin label, not a contents title; it stays plain.
- PDF page 91 prints فإنه بمكن حساب with a ba; keep بمكن, do not change it to يمكن.
- PDF page 91, example 14: the question says 10L while the solution prints 1000 × 105, and 273 becomes 373 in the last fraction; keep all of these as printed.
- PDF page 91 prints دائما and حجما without tanwin in the body, while the figure label ثابتًا carries it; keep each as drawn.
- PDF page 92 (printed ٨٦) prints kelvin temperatures with a raised letter o after the K ($300K^o$, $400K^o$); keep the mark, keep it after the K, and write it ^o.
- The book prints Celsius temperatures as digit, C, then a raised letter o (p.93: 0C, 4C, 6C, 7C, each with the raised o after the C): write $4C^o$, never reorder it to 4 °C.
- PDF page 95: the ionization equation prints Gass with a double s and e− with the minus on the baseline, not raised; keep both as printed.
- PDF page 95: the last column header of table (2) prints البلازم without the final alif, while the body prints البلازما; keep each as printed.
- PDF page 95: the body prints التاين, احياناً and بانها without hamza, and إستمرارك, إستمريت and لإنتزاع with one; keep each as printed.
- PDF page 99 (printed ٩٣) prints Thermonuclear Function; do not correct it to Fusion.
- PDF page 99 (printed ٩٣) prints the unit as Mev with a lowercase v; do not change it to MeV.
- PDF page 99 (printed ٩٣) prints يظهرحث and مايسمى with no space, اي ان, اطراف, اخر, اطلاق and الى without a hamza, and إستغلالها with one; keep each as printed.
- PDF page 99 (printed ٩٣): الخصائص العامة للبلازما:, بعض تطبيقات فيزياء البلازما: and المولدات المغناطوهيدروديناميكية MHD(Magneto Hydrodynamic): are coloured margin labels, not contents titles; write them plain, without ###.
- Coloured bold body-size labels at the right margin (ملاحظات، خلاصة :، كيف نحصل على بلازما ؟) are run-in labels: write them plain, without ###.
- The book prints التأين and للتاين on the same page: keep each occurrence as drawn.
- PDF page 101 (printed ٩٥): التوتر السطحي : is a coloured margin label, not a contents title; write it as plain text, not a ### heading. (2)القوى في الموائع : is the centred, numbered lesson title and takes ###.
- PDF page 101 (printed ٩٥) prints the temperatures as 0C^O and 4C^O, with a raised capital O after the C; do not move it before the C or change it to °.
- PDF page 101 (printed ٩٥) prints الأن, والإنزلاق, تؤثرعلى (joined), إلتصاق, بالاسطح, الاناء and وان; keep each as printed.
- PDF page 102 (printed ٩٦) prints Forse in the dimensions equation; do not change it to Force.
- PDF page 102 (printed ٩٦) gives the symbol of the surface tension coefficient as T in the body but γ in the equations; do not unify them.
- PDF page 102 (printed ٩٦) prints القوه, بقوه, كتله خفيفه and الحاله with ه, and both السطحي and السطحى; keep each as printed.
- PDF page 102 (printed ٩٦): تعريف معامل الشد (التوتر) السطحى Coefficient of surface tension: is a coloured margin label, not a contents title; it stays plain.
- PDF page 103, example (15): the solution uses 0.4 grams as 0.4 with no conversion to kilograms and prints 25 N/m; keep the numbers as printed.
- PDF page 103 prints الجزئيات once and الجزيئات elsewhere; keep each occurrence as printed.
- تقويم ذاتي : is a coloured bold label at the right margin, not a heading: write it plain, without ###.
- The book prints الحوانب (for الجوانب), بسببب, وكانه and النظرية الجزيية (for الجزيئية): keep each as drawn.
- PDF page 105 (printed ٩٩): الخاصية الشعرية Capillarity: is a coloured margin label, not a contents title; write it plain, without ###.
- PDF page 105 (printed ٩٩) prints both الأنابيب and الانابيب, and الاقلام without a hamza; do not unify them.
- PDF page 105 (printed ٩٩) prints مايحدث, صغيرعند, أكبروهذا and الحبرمن without a space, and إتجاه and إمتصاص with a hamza; keep each as printed.
- The book sometimes prints two words with no space between them (الاختبارالمختبرية، أومن، تبخرغرام): keep them joined as printed.
- The lesson heading التبخر و التكاثف: is printed with a space after و and a colon, unlike the contents list (التبخر والتكاثف): keep the heading as printed, marked ###.
- PDF page 109 (printed ١٠٣): الموائع الساكنة ( Fluids at Rest): is a coloured margin label, not a contents title; write it plain, without ###. قاعدة باسكال (Pascal’s Principle): is a contents lesson title and takes ###.
- PDF page 109 (printed ١٠٣) prints الضغط الذي تنتج, كلما زاد صعدت and إستغلال; keep each as printed.
- PDF page 111 (printed ١٠٥) prints + between the two fractions of equation (3); do not change it to =.
- PDF page 111 (printed ١٠٥) prints بفضلً with fathatan above the lam; do not change it to a kasra or remove it.
- PDF page 111 (printed ١٠٥) prints مايسمى and صغيربرفع with no space; keep them joined.
- PDF page 111 (printed ١٠٥): تطبيقات على قاعدة باسكال: is a coloured margin label, not a contents title; write it plain, without ###.
- On PDF page 112 the picture frame of figure 18 cuts the first digit of Torricelli's death year: write [غير مقروء]٦٤٧ with no closing bracket, and do not complete the year from the known date.
- On PDF page 112 the brackets in الضغط الجوي(أو سالب)إذا كان are printed reversed: keep them as printed.
- PDF page 113 (printed ١٠٧): المانومتر: is a coloured margin label, not a contents title; write it plain, without ###. الطفو وقاعدة أرخميدس: is a contents lesson title and takes ###.
- PDF page 113 (printed ١٠٧) prints المتسودع once for المستودع, and كما فى الشكل(19)غاز with words apparently missing before غاز; do not repair either.
- PDF page 113 (printed ١٠٧) prints Pa on the baseline in the text and equations, but with a subscript a in figure 19; keep each as printed.
- PDF page 113 (printed ١٠٧) prints the temperature as –5c^o, with a lowercase c before the raised o; do not change it to °C.
- PDF page 113 (printed ١٠٧) prints الأخر, بالاضافة, إرتفاع, الخاصيه and القوه; keep each as printed.
- PDF page 114 (printed ١٠٨): مبدأ أرخميدس و الطفو : is the lesson title and takes ###, worded as printed, not as in the contents (الطفو وقاعدة أرخميدس); تجربة أرخميدس: is a coloured margin label and stays plain.
- PDF page 114 (printed ١٠٨) writes the apparent weight as w with a lowercase l subscript ($w_l$), not a capital L.
- PDF page 114 (printed ١٠٨) prints ويرمز له الرمز, خسر جزء, أى أن and اي وزن; keep each as printed.
- On PDF page 115 the liquid subscript is a lowercase l in the body text ($\rho_l$, $w_l$) but a capital L in the figure label ($w_L$) — keep each as drawn, never unify them.
- PDF page 116 (printed ١١٠) prints سائل كثافته ساكن with no symbol after كثافته; do not supply ρ.
- PDF page 116 (printed ١١٠) prints (P1 – P2) = ρg with no h, F = F1 – F2, and Pg(Ah) with a capital P; keep each as printed.
- PDF page 116 (printed ١١٠) prints وارتفاها, المغمرة, and both تعطى and تعطي; keep each as printed.
- PDF page 116 (printed ١١٠): the weight in water is w with a lowercase l subscript, not a capital L.
- PDF page 116 (printed ١١٠): إستنتاج قاعدة أرخميدس: and تطبيقات عملية: are coloured margin labels, not contents titles; write them plain, without ###.
- PDF page 117, example 18: the volume is printed 0.5m² (not m³), the displaced water weight is printed 300 N although the line above gives 3000N, the numerator of the h fraction is a lowercase w, and the result 0.05 has no unit — keep all four as printed.
- PDF page 118 (printed ١١٢): الموائع المتحركة Fluid Dynamics is the contents lesson title and takes ###; انسياب الموائع Fluid flow, انسياب منتظم وغير منتظم and الانسياب المنتظم Steady flow are coloured margin labels and stay plain, without ###.
- PDF page 118 (printed ١١٢) prints the velocities in the body text with the Greek letter nu ($\nu_1, \nu_2, \nu_3$), while الشكل (21) labels them with a lowercase Latin v at A and B and a capital V at C; keep each as printed.
- PDF page 118 (printed ١١٢): the subscript of the capital V at C in الشكل (21) is unreadable in the print; keep the marker and do not supply 3 from the body text.
- PDF page 118 (printed ١١٢) prints ABCشكل with no space, both انسياب and إنسياب, both نقطه and نقطة, and ثابته, الحاله, بالنسبه and لأنبوبه with ه; keep each as printed.
- PDF page 119 (printed ١١٣): the four magenta lines (إنسياب قابل للإنضغاط أوغير قابل للإنضغاط, إنسياب لزج أو غير لزج, إنسياب دورانى أو غير دوارني:, معادلة الإستمرارية Equation of Continuity) are coloured margin labels, not contents titles; write them plain, without ###.
- PDF page 119 (printed ١١٣) prints Viscou:s flow with a colon inside the word, and both دورانى and دوارني / الدوارنى; keep each as printed.
- PDF page 119 (printed ١١٣) prints the flow speed as a Greek nu ($\nu$) in the text and equations, but as a Latin v in figure 23; keep each as printed.
- PDF page 119 (printed ١١٣): the arrow at the narrow section of figure 23 has no printed label; do not supply A_2.
- PDF page 120 (printed ١١٤) prints (التدفق الجمي) for الحجمي, although الحجمي is printed correctly just before it; do not repair it.
- PDF page 120 (printed ١١٤) prints والمواسيريعتمد and لايقبل with no space, a stray full stop in في الجسم: ., and both الانضغاط and للإنضغاط; keep each as printed.
- PDF page 120 (printed ١١٤) prints the flow velocity as the Greek letter ν ($\nu$), not a Latin v; the volume is a capital V.
- PDF page 120 (printed ١١٤): نص معادلة الاستمرارية :, معدل التدفق Rate of flow : and تطبيقات معادلة الاستمرارية في حياتنا اليومية: are coloured margin labels, not contents titles; write them plain, without ###.
- PDF page 121: the velocity symbol in the flow equations is printed as the Greek letter ν, so write \nu, not a Latin v.
- PDF page 121, example 20: the result is printed \frac{20}{5} m/s and the flow rate unit \frac{m}{s}; keep both, do not change them to 20/9 or m^3/s.
- PDF page 121, example 21: both areas are printed A_0 (1.4cm^2 and 0.35cm^2); keep the second A_0 although the figure labels that section A.
- PDF page 122 (printed ١١٦) prints (A_0/A – 1) with no square on the ratio, ν_0² = 9/3 = 3, and the flow rate in m²/s; keep all three as printed.
- PDF page 122 (printed ١١٦) prints the last pressure symbol with a doubled subscript, $P_{2٢}$; keep both digits.
- PDF page 122 (printed ١١٦) spells the name برنولى, برنولي and بيرنولي; keep each as printed, never unify them.
- PDF page 122 (printed ١١٦): the velocity is the Greek ν ($\nu$) in the body text and equations but an italic v in the labels of figure (24); keep each as drawn.
- PDF page 122 (printed ١١٦): قاعدة برنولى Bernoulli’s rule is a lesson title and takes ###; لتطبيق قاعدة برنولي: and إشتقاق قاعدة بيرنولي: are coloured margin labels and stay plain.
- The book spells the name both برنولي and بيرنولي on the same page (printed page 117) — keep each occurrence as printed.
- In the Bernoulli lesson the velocity symbol is drawn as Greek nu — write $\nu$, not a Latin v.
- PDF page 124: the energy expression for section (B) prints $\rho gh_1$, not $h_2$; the definition of $h_2$ says في الموقع الأول; and the horizontal-pipe condition prints $(h_2 - h_1)$ with a minus, not an equals sign — keep all three.
- PDF page 124 spells the name both بيرنولي and برنولي — keep each occurrence as printed.
- PDF page 126: the solution prints Atomospheric pressure with an extra o; keep it as printed.
- PDF page 126: question 1 prints انسياب الما without the final hamza beside الماء in the same question, and Bernoulli is spelled بيرنولي in the solution but برنولي in question 2; keep each as printed.
- PDF page 127 (printed ١٢١): تطبيقات معادلة برنولي: is a contents lesson title and takes ###; the numbered titles 1 – قوة الرفع في الطيور: and 2 – قوة الرفع في الطائرة : stand alone on their lines and take ### too.
- PDF page 127 (printed ١٢١) breaks the paragraph in mid-sentence after ضغط الهواء تحت; keep the break before الجناح أكبر منه.
- PDF page 127 (printed ١٢١) prints جناح الطائريث يعمل; do not repair it to بحيث or حيث.
- PDF page 127 (printed ١٢١) prints أولحساب and الجووالطيران with no space, both برنولى and برنولي, and both انسياب and إنسيابه; keep each as printed.
- The unit summary on PDF page 131 prints Pascal's formula as $F_2 = \frac{F_1A_1}{A_1}$, with subscript 1 on both A's, and a stray = between مبدأ باسكال. and the formula: keep both as printed, never change the numerator to A_2.
- The opener of the second unit (page 134) prints الديناميكا الحرارية, both as the title and inside the picture, while this contract's chapter list spells it الديناميكيا الحرارية — write each occurrence as it is printed on its own page.
- PDF page 139 (printed ١٣٣): درجة الحرارة : is a coloured margin label, not a contents title; write it plain, without ###.
- PDF page 139 (printed ١٣٣) prints اَخر with a fatha on a bare alif (no madda), خلطاً شائعاً and مدى واسع; keep each as printed.
- PDF page 140 (printed ١٣٤): ما الحرارة ؟ and مصدر الحرارة: are coloured margin labels, not contents titles; write them plain, without ###.
- PDF page 140 (printed ١٣٤) prints اَخر twice with a single fatha on a bare alif; do not change it to آخر or آَخر.
- PDF page 140 (printed ١٣٤) prints لانهما, القهوة الساخن, وبناءاً and جزئ, and both هى and هي; keep each as printed.
- PDF page 141 (printed ١٣٥): مصادر أخرى للحرارة: and الاتزان الحراري: are coloured margin labels, not contents titles; write them plain, without ###. الاتزان والقياس الحراري: is a contents lesson title and takes ###.
- PDF page 141 (printed ١٣٥) prints بقايا الحيوانات النباتات with no و, بين جسمين متساوي, ويكون الجسمين, إنتقال, إستعادة and هى; keep each as printed.
- PDF page 142 (printed ١٣٦): بعض التطبيقات الحياتية على التوازن الحراري: is a coloured margin label, not a contents title; write it plain, without ###.
- PDF page 142 (printed ١٣٦) prints أوجسمين and بعدالاتزان with no word space, أجزاءه, and إنتقال in the figure (3) caption beside انتقال in the body; keep each as printed.
- PDF page 149 prints تسخين المارشميلو على تار الفحم with تار, not نار — keep it.
- PDF page 149 prints الأشعاع with the hamza above the alif in the list of heat-transfer methods — keep it.
- PDF page 149 has a partly cut-off English line, to evaporate, under the first label of the picture grid — keep it as a second entry in that cell after <br>.
- On PDF page 151 the symbol for specific heat is printed as lowercase c in the running text and in m × c, but as capital C in the stacked-fraction lines (C =): keep each case as drawn and do not unify them.
- On PDF page 151 the unit is printed with a backslash in J\ Kg.C° and with a slash in 4180J / Kg.C°: keep each as printed.
- The book prints a backslash, not a slash, for division in units and results (J\kg.C, J\ Kg.C, 284000 \ 6200), and mixes kg with Kg on one page — keep each as printed.
- The degree sign in specific-heat units moves: °J\kg.C in one place, J\ Kg.C° in another — keep it where it is printed.
- A quantity can be printed with its unit to the left of the number (Kg10) on the same page as the usual order (10kg): write each as drawn, the reversed one as plain text, and do not reorder it or change the capital K.
- The solution of the heat capacity example on PDF page 154 ends in J with a raised o and no slash or C: write $J^{o}$ and do not complete it to J / °C.
- A double rule printed under a final result is written \underline{\underline{...}} inside the math run.
- PDF page 156: the Boltzmann constant is printed with its exponent to the left of the 10 (1.38 × ²³⁻10 J /K); keep it there, written {}^{–23}10, and do not move it after the 10.
- PDF page 156: the average kinetic energy result is printed 6.21 × 10^{12} J with a positive 12; do not change it to –21.
- The degree ring is drawn on either side of the C (27°C but 273 + C° on PDF page 156); transcribe each occurrence as drawn.
- PDF page 158 (printed ١٥٢): أنواع الأنظمة في الديناميكا الحرارية: and أمثلة حياتية بسيطة: are coloured margin labels, not contents titles; write them plain, without ###.
- PDF page 158 (printed ١٥٢) prints Q = + ΔU + W with an extra + after the equals sign; keep it.
- PDF page 158 (printed ١٥٢) prints سائل أو عاز (no dot, not غاز), بإنتقال, and المحيط.. with two dots; keep each as printed.
- PDF page 159 (printed ١٥٣): الإنتروبيا : is a contents lesson title printed as a heading; write it with ### and keep the hamza below the alif as printed on the page, although the contents list spells it الأنتروبيا.
- PDF page 159 (printed ١٥٣) prints تغييرالحالة with no word space, علينا ان نتعرف without a hamza, and الحركة تصاحبها انتشار; keep each as printed.
- PDF page 160 (printed ١٥٤): الموت الحراري للكون والإنتروبيا : and العوامل التي تعمل على تغيير الإنتروبيا: are coloured margin labels, not contents titles; write them plain, without ###.
- PDF page 160 (printed ١٥٤) prints فيهاٍ with a kasratan, a stray closing bracket in كمية الحرارة) ( Q )/, and إفتراض، الإصطناعي، أكتسب، أى، لايمكن and مالا نهاية; keep each as printed.
- PDF page 162: the entropy example divides 6840 by 12 (°C, not kelvin) and prints the result as 570 J /T — keep the values and the unit as printed.
- PDF page 162: the book spells the thermometer both الترموميتر and الثيرمومتر — keep each occurrence as printed.
- PDF page 169 (printed ١٦٣): التقويم: is a coloured margin label that opens the question list, not a contents title; write it plain, without ###.
- PDF page 169 (printed ١٦٣) gives the specific heats in question 8 as 400 °C and 4200°C and the heat capacity in question 9 as 900J; do not repair the units.
- PDF page 169 (printed ١٦٣), question 11, prints ×10⁵ J /Kg before its factor 3.34, which falls on the next line; keep that order.
- PDF page 169 (printed ١٦٣) prints الإناء الذي يستخدم في الطهي يكون لها, درجة الحرارة النهاية, لاتمام and بإستخدام; keep each as printed.
- PDF page 170, question 13: option d is printed 88 =185 °C with no K after 88 and no minus before 185, the third option is labelled with a capital C, and part ج prints a stray = after من — keep all of them.
- The book prints الاَتية with a fatha-like stroke over the alif, not a madda — keep الاَتية, do not write الآتية.
- The unit 3 opener prints الاهتزازات in its title but الإهتزازات (hamza under the alif) inside its illustration, and the illustration writes الموجى with a dotless final ya — keep each as printed.
- PDF page 177 prints (نيوتن) in a small white box on the footer band; it is not part of the running footer, so keep it as the last line of the page.
- PDF page 177, example (1), prints علق بنهاية زنبرك طماطم وزنه 28N; do not add كيس or any other word before طماطم.
- The self-assessment question on the hanging spring prints the mass as كتلته 0.2 with no unit; do not supply kg.
- The worked spring example prints ½ (311 N/m)(0.09)² = 2.5 J although the product is about 1.26 J; keep 2.5 J.
- The إضاءة box on the oscillating ball cites its figure parts with mixed case, (3–C) and (3–d), and prints اهتزازته; keep both as drawn.
- Page 180: the body prints «وتؤثر الجاذبية الأرضية أيضاً في الثقل بقوة،» with no symbol after بقوة — do not supply $F_g$.
- Page 180, figure 4: the letter A is printed at two different points — keep both, do not reletter one.
- Page 180, figure 5: the subscript in $F_{Sin\vartheta}$ is drawn with the curled theta (\vartheta) and a capital S, while figure 4 uses the plain \theta — keep each as drawn.
- Page 186 prints «طولاً موجباً واحداً» (with ب, not موجياً) and «فإن الجسيمان لهما نفس الطور» (not الجسيمين): keep both as printed.
- Page 186 calls λ «الرمز اللاتيني» although the letter is Greek: keep اللاتيني as printed.
- Page 187 prints the wave speed in λ = ν T and λ = ν / f with the Greek nu glyph (ν), not a Latin v: write \nu there.
- Page 187 body text says the figures run from (9 – a) to (9 – b) although the figure has panels a to d: keep (9 – b).
- PDF page 188, شكل(10): the caption prints 40m with no decimal point although the graph shows 4.0 m — keep 40m.
- PDF page 188, شكل(10): the lowest vertical-axis labels are printed −20.1 in graph (a) and 20.3 in graph (b), and graph (a) labels that axis only (m) — keep all three as printed.
- Page 190 prints والزمن لدوري (no alif), 91m/s as the numerator over 0.271S, solution letters in the order a, b, d, c, and 1.76 with no unit: keep all of them.
- Wave speed is drawn with two different Greek letters on page 190: round υ in υ = d/t and pointed ν in λ = ν/f. Write \upsilon and \nu as each is drawn, never a Latin v and never unified.
- The hertz unit is printed both HZ and Hz on page 190: keep the case of each occurrence.
- The coloured label «تقويم ذاتي:» at the right margin is a run-in label, not a section title: write it as a plain line, without ###.
- PDF page 198 (printed ١٩٢): ملخص مراجعة الفصل: is a contents lesson title and takes ###, although the contents call it ملخص مراجعة الوحدة on page ١٩٣; keep the wording printed on the page.
- PDF page 198 (printed ١٩٢) prints the wave speed in λ = ν / f with the Greek nu glyph (ν), not a Latin v; write \nu there.
- PDF page 198 (printed ١٩٢) prints قانون االانعكاس with a doubled alif, الاَتية and الاَخر with a fatha instead of a madda, and both الانكسار and الإنكسار; keep each as printed.
- PDF page 199 (printed ١٩٣): تقويم الفصل is a contents title and takes ###; تقويم ذاتي: is a coloured margin label, not a contents title, and stays plain.
- PDF page 199 (printed ١٩٣), set أ: the statement تكون إزاحة الوسط فى الموجة المستعرضة after item 9 has its own answer brackets but no number; do not supply 10.
- PDF page 199 (printed ١٩٣) prints الإهتزازات, الإهتزازة, الإحتكاك, إتجاه and بإنتظام with a hamza beside الاهتزازية and الاتجاه without one, and mixes الدورى / الدوري, الموجى / الموجي and فى / في; keep each as printed.
- The displacement graph in the wave exercises (PDF page 202) prints its vertical axis as 0.6, 0, 0, –0.6, –0.6: keep the repeated 0 and –0.6, never renumber the scale.
- On a picture opener page the small line above the title that names the unit and chapter (الوحدة الثالثة : الفصل الثاني) is plain text; only the large title under it (موجات الصوت) takes ## .
- The wave-speed symbol in $\lambda = \frac{\nu}{f}$ is drawn as an upright Greek nu, not a Latin v — where the crop shows that glyph write \nu, and do not change it to v because the quantity is a speed.
- The book prints وهذا يعرف بزاوية الانعكاس، الذي ينص على (not قانون الانعكاس) — keep it.
- On PDF page 215 the body prints the speed symbol as the Greek nu glyph (`$\nu_s$`) while the figure prints an italic Latin v (`$v_s$`) — transcribe each glyph as drawn and do not unify them.
- Where velocity is printed with the Greek nu glyph (hooked left arm, curved right arm, no serifs), as in the Doppler equation on PDF page 216, write $\nu$, $\nu_d$, $\nu_s$ and do not change it to Latin v.
- On PDF page 217 the table prints the speed symbols as the Greek nu glyph (`$\nu$`, `$\nu_d$`, `$\nu_s$`) while the figure prints an italic Latin v (`$v$`, `$v_s$`) — transcribe each glyph as drawn and do not unify them.
- On PDF page 217 a stray backslash is printed after الحل: — keep it, written `\\` so that Markdown shows one backslash.
- On PDF page 217 the temperature is printed with the degree sign after the letter (`$20C^o$`) and the frequency unit as HZ — keep both, do not change them to 20°C or Hz.
- PDF page 218 (printed ٢١٢) prints the speeds in the Doppler equations as the Greek letter ν, so write \nu, \nu_s and \nu_d, not a Latin v.
- PDF page 218 (printed ٢١٢) prints the frequency units as HZ and MHZ with a capital Z; do not change them to Hz or MHz.
- PDF page 218 (printed ٢١٢) prints both تأثير دوبلر and تاثير دوبلر, and both أخري and الأخرى; keep each as printed.
- PDF page 221 (printed ٢١٥): طول عمود هواء الرنين (Resonant Air Column Length) is a coloured margin label, not a contents title; write it plain, without ###.
- PDF page 221 (printed ٢١٥) prints فعلي سبيل المثال with a dotted ya, and الانبوبة without a hamza beside أنبوب; keep each as printed.
- On PDF page 222, the bold magenta line standing alone at the right margin (ترددات الرنين فى أنبوب مغلق:) is a heading: write it with ### and keep the printed colon.
- PDF page 222 prints الاَخر with a fatha over the alif, not a madda: do not change it to الآخر.
- PDF page 222 prints يهتزبحرية with no space: do not separate the words.
- PDF page 222 glosses عقدة إزاحة as (Displacement) only: do not add Node.
- PDF page 223 (closed tube resonance) prints L = 1/4 with no λ in the first term, L = λ(2 n-1)/2 with denominator 2, and fn = n(2 n-1)/4L with n as the first factor; keep all three as printed.
- PDF page 223 prints the harmonics list as f1, f3, f3, f5, f7 with f3 twice, and شرطالعقدة as one run; keep both.
- On PDF page 223 the speed symbol is drawn as a Greek nu (hooked left stroke, no flat serifs), so it is written $\nu$, not a Latin v; check the glyph on the crop wherever the speed symbol appears.
- PDF page 224 (printed ٢١٨) prints the speed of sound as the Greek letter ν ($\nu$) in the resonance equations and in the definition line, not a Latin v; keep $\nu$.
- PDF page 224 (printed ٢١٨) prints the harmonics as $f_1, f_2, f3, f,_4$, with the 3 on the baseline and a comma before the subscript 4, and prints $fn$ with n on the baseline; do not regularise them to subscripts.
- Page 226 prints o.21m with a letter o in place of the zero, beside a correct 0.653 m: keep the letter o.
- Page 226 prints the equation line = 2 (LB - LA) with nothing left of the equals sign: do not supply λ.
- Page 226 prints the label المطلوب: with nothing stated after it: do not supply the missing quantity.
- Page 226 prints the hertz unit as HZ in the question and the working but as Hz in the givens: keep each as drawn.
- Page 226 prints one half as the single slanted glyph ½: write ½, and keep \frac for fractions stacked over a horizontal rule.
- PDF page 227 (printed ٢٢١): ملخص مراجعة الفصل: is a contents lesson title and takes ###.
- PDF page 227 (printed ٢٢١) prints the second closed-tube length as λ/4 with a separate 3 after it; do not move the 3 to make 3λ/4 and do not join it into 43.
- PDF page 227 (printed ٢٢١) prints no equation after ويمكن حسابه بالمعادلة الاَتية: and no temperature number beside C ); do not supply them and do not mark them illegible.
- PDF page 227 (printed ٢٢١) prints تأثير دوبل in the terms column beside تأثير دوبلر in the body, اَخر and الاَتية with a fatha instead of a madda, and اكثر without a hamza; keep each as printed.
- The symbols appendix (PDF page 231) draws theta as a wide round capital with a full crossbar in rows ٥ and ١٧ — write $\Theta$ there, not θ.
- The symbols appendix (PDF page 231) prints the unit of الزمن الدوري as $ms^{-2}$, hertz as HZ, and the unit of نصف القطر and طول القوس as (meter)m — keep all of them as printed.
- In the symbols-and-units table the density row prints the unit as $Kgm^{-3}$ (Kilogram) — keep the incomplete gloss, do not complete it to kilogram per cubic metre.
- In the symbols-and-units table the power row prints 1watt (J/s) with an old-style 1 that looks like a small capital I, joined to the word — write 1watt, do not drop the 1 or add a space.
- In the symbols-and-units table the unitless rows print لا وحدة له in one row and لاوحدة له (no space) in another, each stacked over (كمية عديمة الأبعاد) — keep each spelling as printed and join the two lines with <br>.
- The book prints the arc length both as small s and as capital S, even inside one equation (s = rθ ⟶ θ = S/r): keep the case of each one as drawn.
- The total-work equation (PDF page 60) prints W_1, W_2 and W_n with a capital W but a lower-case w_i after the first Σ, and its second Σ has no limits — keep both as printed.
- The horsepower line (PDF page 60) prints the watt unit in lower case, 1hp = 746 w — do not capitalise it.
- PDF page 65 prints الحصوول with a doubled و (يمكن الحصوول عليها كالآتي) — keep it.
- PDF page 96: the table row label is printed التأثر بالمجلات المغناطيسية (not بالمجالات) — keep it.
- PDF page 96: الكهرومغناطيسيةحيث and تجهيزطاقة are printed with no space between the words — keep them joined.
- Charge marks printed inside a figure (+++, ++, +, –) are labels: list each one, and write a lone plus as \+ so it is not read as a nested bullet.
- PDF page 132 (تقويم الفصل) prints وطبيقاها, االتكاثف and المصططلح — keep all three spellings.
- PDF page 132, item 6 prints the pressures as 105Pa and 106Pa with every digit on the baseline — do not turn them into powers of ten.
- PDF page 136: the book prints a hamza under the alif in إستقصائي، الإبتدائية، والإستنتاج، الإهتمام، وإنتقال, and also prints انتقال without it and both الاجسام and الأجسام — keep each as drawn.
- PDF page 136: the last step of the activity says كما في الخطوة الثالثة although the initial temperature is recorded in the second bullet — keep الثالثة.
- PDF page 136: عصرالثورة is printed with no space — keep it joined.
- The book prints a hamza under the alif in إختلاف، الإضطراب، إنتقال، للإنتقال، لإنتقال — keep it, do not normalise to a bare alif.
- The book sometimes prints two words with no space between them (جيدلإنتقال، أوالحمل) — keep them joined.
- The book prints اَلية with a fatha on the alif where آلية is expected — keep the fatha.
- The book prints a hamza under the alif in الإنبعاث، إنتقال، لإنتقال (PDF page 148) — keep it, do not write الانبعاث or انتقال.
- The campfire figure on PDF page 148 prints its labels مصدر الحراري (no ال on مصدر) and الاشعاع (no hamza), while the rest of the page prints الإشعاع — keep each as drawn.
- The heading ١. الحركة الدورية prints its English gloss as (Period Motion), not Periodic Motion — keep it.
- The caption of شكل (7) on PDF page 185 prints the wave speed as 4.0 m, not 4.0 m/s: keep the unit as printed.
- PDF page 185 prints ازاحة without a hamza in the first line and الإزاحة with one further down: keep each as drawn.
- The unit hertz is printed both Hz and HZ, sometimes on the same page (PDF page 189, example 5) — keep each occurrence as printed.
- PDF page 196: the question ending شكل ( 14 – b ؟ prints no closing bracket before the question mark — do not add one.
- PDF page 196: تداخلاَ بناءً is printed with a single fatha on the first word, and ازاحتها without a hamza — keep both as printed.
- PDF page 197 prints الشكلين ( 15 – a ) و ( 15 – c ) in the paragraph above figure 15; keep the a, do not change it to b.
- Figure 15 on PDF page 197 labels one node C in panel c, the right end of panel a A, and the middle of a loop in panel b N; keep these labels as printed.
- PDF page 201 numbers two consecutive questions 15 (الموجة الموقوفة, then بندول بسيط): keep both as 15.
- PDF page 201, the pendulum question prints its options cut short, (b) 24.m, (d) 11.9 and (e) 9.: keep them so, never complete the digits or add the unit.
- The book can print بإستخدام with a hamza under the alif (page 203, item c/) — keep it as drawn, do not change it to باستخدام.
- PDF page 149 prints مكعب ااثلج with two alifs and no lam before the ث in the ice-cube label — keep it, do not change it to الثلج.
<!-- observed:end -->
