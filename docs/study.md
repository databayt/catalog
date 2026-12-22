# The lesson study pack: how it is written

Every lesson gets `summary.md`, `qbank.json`, `assignments.json` and `exams.json` (a quiz), written from its
`lesson.md` and nothing else. Chapters and the book get tests assembled from the lessons' banks.

## Rules for whoever writes

1. **Only the lesson.** Do not add a fact, a figure or an example the lesson does not contain, even a true one.
   If the lesson and general knowledge disagree, the lesson wins, because the exam is set from the book.
2. **The book's language and terms.** Modern Standard Arabic (or the book's own language), simple sentences, the book's
   own word for each idea, with its Latin term where the book prints one.
3. **`[غير مقروء]` is unreadable print.** Never ask about it, never fill it in.
4. **Religious text** is quoted exactly as `lesson.md` has it, or not at all.

### Questions

Rules 3 to 9 are the ministry's own, from the exam guide.

1. Each question has `page` (the PDF page in the `<!-- page N -->` mark above the answer) and `quote`: 4 to 25 words
   copied exactly from that page that prove the answer.
2. `level`: remember 20 %, understand 30 %, apply 40 %, analyze or higher 10 %. `apply` means using the idea on a case
   the lesson does not spell out. `difficulty`: easy, medium, hard.
3. One idea per question, about something that matters. Never about a page number, a figure number or a trivial detail.
4. Do not lift the sentence from the book. Ask it another way.
5. `mcq`: at least four options of one kind and similar length, exactly one right, no "all of the above", no negative
   stem, no word shared only by the stem and the right option. The wrong options are mistakes a student really makes.
6. `fill_blank`: `______` near the end of the sentence, at most two, and only for a term or a fact.
7. `short_answer`: explain, compare, give a reason, solve. The answer is what earns full marks, in at most three sentences.
8. `true_false`: plainly true or plainly false. At most one question in eight.
9. `explanation`: why the answer is right, in one or two sentences, for the student who got it wrong.

### Summary

What the student must leave with: the idea in two or three sentences, then the points as a short list, then a
"المصطلحات" list of the lesson's terms with their meanings. A table only where the lesson compares things. A quarter of
the lesson's length at most, 400 words at most, 60 at least unless the lesson is shorter. No title line, no page marks.

### Chapter and book summaries

Written from the lessons' checked summaries (`digest/<c>.source.md`) and nothing else, so no new claim can enter.
A chapter: what ties its lessons together in two or three sentences, then the points to revise, then the ideas students
mix up. 300 words at most. The book (`book.source.md`): one line for what the book is about, then one short paragraph for
each chapter in order. 800 words at most. No title line. A one-lesson chapter has none: its lesson's summary is it.

### Homework and assignment

One `homework` (about 20 minutes, 3 to 5 tasks that practise the lesson) and one `assignment` (a longer task with
something to hand in: an observation, a labelled drawing, a comparison, a small survey). Both can be done in a Sudanese
home with no laboratory, no internet and no purchase, and are safe for a student alone. `tasks` and `rubric` are
lists of strings. `rubric`: what a full-mark answer shows, one point an entry.

## What the machine does

| Step | Command | Who |
|---|---|---|
| Choose lessons whose pack is missing or stale, lay out `.work/study/…` | `pnpm study prep <book>` | script |
| Write `summary.md`, `questions.json`, `assignments.json` | | a model |
| Drop what the page does not support, shuffle the options, hide the key | `pnpm study sift <book> <c/l>` | script |
| Answer every question with the lesson and no key | | another model |
| Freeze those answers, then show the key to compare | `pnpm study reveal <book> <c/l>` | script |
| Keep the confirmed questions, make the quiz, write the lesson folder | `pnpm study settle <book> <c/l>` | script |
| Lay out missing or stale chapter and book summaries; save what was written | `pnpm study digest <book> [--settle]` | script |
| Chapter tests, midterm, final | `pnpm study exams <book>` | script |

An older bank goes through the same steps; a question that fails is dropped. Each file carries `lessonHash`. When the
lesson's text changes, `pnpm study status` shows its files as stale.

The state exam's marks per unit and per level are in `docs/blueprints/<subject id>.json`, from the ministry's yearly
exam guide. A book without one is weighted by the length of its chapters.
