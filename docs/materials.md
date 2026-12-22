# Free materials: what may be linked, and who decides

For each lesson, a few free things on the internet that explain **the same lesson**: up to three videos, two articles,
one audio, one book. Links only. We never copy, download or re-host anything.

## For whoever searches

1. Read the lesson's `summary.md` first. Search with **the lesson's own terms**, and with the common name of the idea when
   the book uses another one (الحمض النووي / DNA).
2. Best first: an Arabic lesson for the Sudanese secondary certificate, then an Arabic lesson at the same level, then
   clear Arabic from a university or an encyclopaedia. English only when Arabic has nothing good, or the subject is English.
3. It must teach **this lesson**, at this level, not the whole chapter or a university course. Nothing good is a fine
   answer: return an empty list rather than something that nearly fits.
4. Give only addresses that a search returned. Never write one from memory.
5. `why`: one sentence to the student about what it adds ("يعرض خطوات الانقسام برسوم متحركة").
6. No file lockers, chat groups, shops, scanned commercial books, or pages that need an account. No video that argues for a
   party, a sect or a product. For Islamic studies and Christian education, link nothing: a person chooses those.

## For the second reader

Keep a material only if its title, its maker and, for an article, its text show that it teaches this lesson at this level.
Open every article. A video cannot be watched here, so when its title does not settle it, refuse it.

## Who decides

A person approves chapter by chapter, in the Kun app or with `pnpm materials approve`. Only then does `materials.json`
exist and reach the CDN. An empty list means a person looked and nothing was good enough. `pnpm materials recheck --apply`
runs weekly and removes links that are gone; one that only fails to answer stays.
