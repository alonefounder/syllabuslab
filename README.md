# SyllabusLab

Login-free UPSC CSE preparation companion: the full syllabus tracked subtopic by
subtopic, a spaced-revision scheduler, PYQ drills with negative marking, recall
cards and a progress dashboard. 521 subtopics across 39 subjects (Prelims GS +
CSAT, Mains GS1-4 and Essay, Botany/Agriculture/History optionals) plus all
2,808 official Prelims PYQs (2011-2026).

Live: https://alonefounder.github.io/syllabuslab/

**No accounts, no servers.** Every tick, note, score and streak lives in your own
browser's localStorage. Export a JSON backup from the ⋯ menu before switching
devices.

## What it does

- **Syllabus** — official UPSC CSE syllabus broken into 521 trackable subtopics
  across four stages (Prelims Paper I, CSAT, Mains GS papers, optionals). Mark
  each subtopic not started / in progress / done, set confidence 1-3, write
  notes, and add your own subtopics anywhere.
- **Today** — revisions due (spaced at 3, 7, 15, 30 and 60 days), your streak,
  a one-tap subject picker for the day, and weak spots.
- **Coverage** — per-subject progress bars, a 16-week activity heatmap and the
  weak-spot list.
- **PYQs** — quick drills drawn from the real question bank with real negative
  marking (GS +2/-0.66, CSAT +2.5/-0.83), auto-logged mistakes. For full timed
  mocks and custom papers, use [PrelimsLab](https://alonefounder.github.io/prelimslab/).
- **Recall** — flip cards built from official PYQs, plus your own cards.
- **Progress** — subtopics done, accuracy by year, minutes logged, backups.

## Data

- `data/syllabus.json` — syllabus taxonomy compiled from the official UPSC CSE
  syllabus (Prelims notice, Mains GS papers, optionals). Not an official UPSC product.
- `data/v1/` — Prelims PYQ dataset (2,808 questions, 2011-2026), carried over
  from [PrelimsLab](https://github.com/alonefounder/prelimslab), which credits
  PrelimsHub for question scans and answer explanations — support them if you can.

## Stack

Plain HTML + CSS + vanilla JavaScript, no build step, no dependencies, no
backend. Deployed on GitHub Pages.
