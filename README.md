# CSCI 102 final desk

A personal study site for USC CSCI 102, Fall 2026 (Mark Redekopp). It holds the lecture slides, past exams, Codio homework, course pages, and lecture notes that were in the source archives, and it indexes them so a search hit opens the page it came from.

The material is copyrighted course content. Run it locally. Do not publish it.

## Final

Saturday, December 12, 2026, 11:00 a.m. Pacific, THH 101, 75 minutes, on paper, closed book. Cumulative, with the first pass on strings, nested loops, arrays, and functions (Lectures 12–25).

## Run

The built site is in `dist/` (pages, search index, and course files). From that folder:

```bash
npx serve -l 43123 .
```

Open http://127.0.0.1:43123

PDF.js needs that HTTP server. Opening `index.html` as a file will not load the slides.

To rebuild from source first:

```bash
npm install
npm run build
cd dist
npx serve -l 43123 .
```

## What is where

- `source/` is the extracted archive: slides, exams, Codio `hw/`, course `pages/`, and `notes/`.
- The Roadmap ties each unit to its lecture decks, the Fall 2026 Codio homework, past-exam pages, and your notes. Checkboxes stay in this browser (`localStorage`).
- Search covers slide text, exam text, homework guides, C++ files, course pages, and notes.
- Tracing drills are pages whose own wording asks for a trace or an output. They link back to that page.

## Not in this archive

HW1a and HW1b were not captured. Gradescope’s interactive sample exams and the Codio labs are not here yet. The published final solution PDFs for Fall 2020, Spring 2021, and Fall 2021 are. Lecture recordings are Zoom links only.
