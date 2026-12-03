#!/usr/bin/env python3
"""Build public/data/catalog.json from source/ course materials.

Text comes from the files. Question labels and excerpts are slices of that
text. Nothing here writes a new exam question or an answer.
"""

from __future__ import annotations

import csv
import hashlib
import json
import os
import re
from html.parser import HTMLParser
from pathlib import Path

from pypdf import PdfReader

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "source"
OUT = ROOT / "public" / "data" / "catalog.json"

RULES: list[tuple[str, list[tuple[str, int]]]] = [
    (
        "sorting",
        [
            (r"bubble\s*sort", 8),
            (r"selection\s*sort", 8),
            (r"quadratic", 5),
            (r"linear\s+vs\.?\s+quadratic", 6),
            (r"\bcomplexity\b", 3),
        ],
    ),
    (
        "strings",
        [
            (r"c-strings?|c strings?|\bcstrings?\b", 6),
            (r"character arrays?", 6),
            (r"\bsubstr\b", 5),
            (r"null terminator|'\\0'", 4),
            (r"\bstrings?\b", 3),
            (r"\banagrams?\b", 4),
        ],
    ),
    (
        "nested",
        [
            (r"nested loops?", 7),
            (r"\bnested\b", 3),
        ],
    ),
    (
        "functions",
        [
            (r"pass-by-value|pass by value|passed by \(?value", 6),
            (r"pass-by-reference|passed by reference|pass by reference", 6),
            (r"\bprototype\b", 5),
            (r"\bfunctions?\b", 3),
            (r"\bvoid\s+\w+\s*\(", 3),
        ],
    ),
    (
        "arrays",
        [
            (r"\barrays?\b", 4),
            (r"\[\s*\d+\s*\]", 2),
            (r"\bindex\b", 2),
        ],
    ),
    (
        "loops",
        [
            (r"\bwhile\s*\(", 4),
            (r"\bwhile\b", 3),
            (r"\bfor\s*\(", 3),
            (r"\bbreak\b", 2),
        ],
    ),
    (
        "conditionals",
        [
            (r"\belse if\b", 4),
            (r"\bif statements?\b", 4),
            (r"\bif\s*\(", 3),
            (r"&&|\|\|", 2),
            (r"\bbool\b", 1),
        ],
    ),
    (
        "expressions",
        [
            (r"setprecision|\biomanip\b|\bfixed\b", 5),
            (r"\bmodulo\b|\bmodulus\b", 4),
            (r"data types?", 4),
            (r"best type", 5),
            (r"integer division", 4),
            (r"\bdivisible\b", 3),
            (r"\bgcd\b", 3),
            (r"\bdouble\b", 1),
            (r"\bcout\b", 1),
            (r"\bcin\b", 1),
        ],
    ),
]

TRACING_RE = re.compile(
    r"\btrac(e|ing)\b|what will be (the )?output|show what the program will output|"
    r"choose the correct output|for the indicated lines, choose the correct output|"
    r"show the contents|what (string|integer|value)s? (is|are) returned",
    re.I,
)
REDACT_RE = re.compile(
    r"<description>|code to trace|code to analyze|<code with blanks>|"
    r"<desired output>|code with if statements|<\s*sequence",
    re.I,
)


def slug(text: str) -> str:
    s = text.lower()
    s = re.sub(r"[^a-z0-9]+", "-", s).strip("-")
    return (s or "section")[:80]


def clean(text: str) -> str:
    text = text.replace("\x00", " ")
    text = re.sub(r"[ \t]+", " ", text)
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text.strip()


def flat(text: str) -> str:
    return re.sub(r"\s+", " ", text).strip()


def score_units(text: str) -> list[str]:
    scores: dict[str, int] = {}
    for unit, pats in RULES:
        total = 0
        for pat, weight in pats:
            if re.search(pat, text, re.I):
                total += weight
        if total:
            scores[unit] = total
    # Only treat two for-loops as nested when the second one starts inside the
    # first brace. Separate functions on the same page each have their own loop.
    if re.search(r"for\s*\([^)]*\)\s*\{(?:[^{}]|\n){0,220}for\s*\(", text, re.I):
        scores["nested"] = scores.get("nested", 0) + 6
    if re.search(r"inner loop|outer loop", text, re.I):
        scores["nested"] = scores.get("nested", 0) + 5
    if re.search(r"\brows?\b", text, re.I) and re.search(r"\bcolumns?\b", text, re.I):
        scores["nested"] = scores.get("nested", 0) + 4
    if re.search(r"reverse order|digits of the number|arbitrary number of|quits when|stop when the user", text, re.I):
        scores["loops"] = scores.get("loops", 0) + 4
    if re.search(r"increasing order|strictly larger", text, re.I):
        scores["loops"] = scores.get("loops", 0) + 4
    ranked = sorted(scores.items(), key=lambda kv: (-kv[1], kv[0]))
    if not ranked or ranked[0][1] < 3:
        return []
    chosen: list[str] = []
    for unit, value in ranked:
        if value >= 3 and unit not in chosen:
            chosen.append(unit)
        if len(chosen) >= 3:
            break
    return chosen


def page_role(text: str) -> str:
    collapsed = flat(text)
    low = collapsed.lower()
    if len(collapsed) < 50:
        return "blank"
    scratch_bits = (
        "intentionally blank",
        "intentionally left blank",
        "blank page",
        "scratch work",
        "scratch paper",
        "nothing on this page will be graded",
        "no work on this page will be graded",
        "you may remove this page",
        "you may detach this page",
    )
    if any(bit in low for bit in scratch_bits) and collapsed.count(";") < 3 and len(collapsed) < 800:
        return "scratch"
    if "student id" in low and ("suggested" in low or "recommended" in low) and collapsed.count(";") < 1:
        return "cover"
    return "body"


def excerpt(text: str, limit: int = 420) -> str:
    one = flat(text)
    if len(one) <= limit:
        return one
    return one[: limit - 1].rstrip() + "…"


def label_for(text: str, page: int) -> str:
    for line in text.splitlines():
        raw = line.strip()
        match = re.match(r"(?:Question\s+)?(\d+)\.(?!\d)\s+(.{8,})", raw, re.I)
        if not match:
            continue
        rest = flat(match.group(2))
        if re.fullmatch(r"[\d.\smin]+", rest.lower()):
            continue
        return f"Q{match.group(1)} · {rest[:68]}"
    for line in text.splitlines():
        raw = flat(line)
        if len(raw) > 24 and "initials" not in raw.lower() and "student id" not in raw.lower():
            return f"Page {page} · {raw[:68]}"
    return f"Page {page}"


def pdf_pages(path: Path) -> list[str]:
    reader = PdfReader(str(path))
    pages = []
    for page in reader.pages:
        try:
            pages.append(page.extract_text() or "")
        except Exception:
            pages.append("")
    return pages


class MainText(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.parts: list[str] = []
        self.skip = 0

    def handle_starttag(self, tag: str, attrs) -> None:
        if tag in ("script", "style"):
            self.skip += 1
        if tag in ("p", "div", "h1", "h2", "h3", "li", "br", "tr"):
            self.parts.append("\n")

    def handle_endtag(self, tag: str) -> None:
        if tag in ("script", "style") and self.skip:
            self.skip -= 1
        if tag in ("p", "h1", "h2", "h3", "li"):
            self.parts.append("\n")

    def handle_data(self, data: str) -> None:
        if not self.skip:
            self.parts.append(data)


def html_main_text(path: Path) -> str:
    raw = path.read_text(encoding="utf-8", errors="replace")
    start = raw.find('id="main"')
    end = raw.find('id="sidebar"', start if start >= 0 else 0)
    chunk = raw[start:end] if start >= 0 and end > start else raw
    parser = MainText()
    parser.feed(chunk)
    return clean("".join(parser.parts))


def md_sections(text: str) -> list[dict]:
    chunks = re.split(r"(?m)(?=^#{1,3} )", text)
    sections = []
    for chunk in chunks:
        chunk = chunk.strip()
        if not chunk:
            continue
        match = re.match(r"(#{1,3})\s+(.+)", chunk)
        title = match.group(2).strip() if match else "Introduction"
        anchor = slug(title)
        body = clean(chunk)
        if len(flat(body)) < 30:
            continue
        sections.append({"n": len(sections) + 1, "anchor": anchor, "title": title, "text": body})
    if not sections:
        sections.append({"n": 1, "anchor": "section", "title": "Page", "text": clean(text)})
    return sections


def guide_sections(text: str) -> list[dict]:
    parts = re.split(r"<!--\s*page\s+(\d+)\s*-->", text)
    # parts[0] is preamble, then pairs of (num, body)
    sections = []
    if parts[0].strip():
        sections.append((0, parts[0]))
    index = 1
    while index + 1 < len(parts):
        sections.append((int(parts[index]), parts[index + 1]))
        index += 2
    out = []
    for number, body in sections:
        title = f"Guide page {number}" if number else "Guide page 0"
        cleaned = re.sub(r"^Current layout:.*$", "", body, flags=re.M)
        cleaned = clean(cleaned)
        if len(flat(cleaned)) < 40:
            continue
        out.append(
            {
                "n": number if number else 0,
                "anchor": slug(title),
                "title": title,
                "text": cleaned,
            }
        )
    if not out:
        out.append({"n": 1, "anchor": "guide", "title": "Guide", "text": clean(text)})
    # Renumber display order but keep anchor stable
    for i, section in enumerate(out, start=1):
        section["n"] = i
    return out


def is_elf(path: Path) -> bool:
    try:
        with path.open("rb") as handle:
            return handle.read(4) == b"\x7fELF"
    except OSError:
        return False


def doc_id_for(rel: str) -> str:
    return slug(rel)


UNITS = [
    {
        "id": "expressions",
        "order": 1,
        "focus": False,
        "focusRank": None,
        "title": "Data types and expressions",
        "lectures": "Lectures 1–5",
        "blurb": "Types, constants, cout and cin, assignment, integer division, modulo, and manipulators such as fixed and setprecision.",
        "slides": [
            "CS102-Lec1.pdf",
            "CS102-Lec2.pdf",
            "CS102-Lec3.pdf",
            "CS102-Lec4.pdf",
            "CS102-Lec5.pdf",
            "CS102MT1-Review.pdf",
        ],
    },
    {
        "id": "conditionals",
        "order": 2,
        "focus": False,
        "focusRank": None,
        "title": "Conditionals",
        "lectures": "Lectures 6–7",
        "blurb": "Comparisons, if / else if / else, and the logical operators &&, ||, and !.",
        "slides": ["CS102-Lec6.pdf", "CS102-Lec7.pdf", "CS102MT1-Review.pdf"],
    },
    {
        "id": "loops",
        "order": 3,
        "focus": False,
        "focusRank": None,
        "title": "Loops",
        "lectures": "Lectures 8–11",
        "blurb": "while and for, tracing a loop by hand, break, and writing a loop that stops on a sentinel.",
        "slides": [
            "CS102-Lec8.pdf",
            "CS102-Lec9.pdf",
            "CS102-Lec10.pdf",
            "CS102-Lec11.pdf",
            "CS102MT1-Review.pdf",
        ],
    },
    {
        "id": "strings",
        "order": 4,
        "focus": True,
        "focusRank": 1,
        "title": "Strings",
        "lectures": "Lectures 14–15",
        "blurb": "C++ string versus a C-string: indexing, size, comparison, substr, and what a character array cannot do.",
        "slides": [
            "CS102-Lec14.pdf",
            "CS102-Lec15.pdf",
            "CS102_MT2_Review2026.pdf",
            "CS102-Lec26.pdf",
        ],
    },
    {
        "id": "nested",
        "order": 5,
        "focus": True,
        "focusRank": 2,
        "title": "Nested loops",
        "lectures": "Lectures 15–18",
        "blurb": "A loop inside a loop, break only leaving the inner loop, and grids or pairs that need two indices.",
        "slides": [
            "CS102-Lec15.pdf",
            "CS102-Lec16.pdf",
            "CS102-Lec17.pdf",
            "CS102-Lec18.pdf",
            "CS102_MT2_Review2026.pdf",
            "CS102-Lec26.pdf",
        ],
    },
    {
        "id": "arrays",
        "order": 6,
        "focus": True,
        "focusRank": 3,
        "title": "Arrays",
        "lectures": "Lectures 12–13",
        "blurb": "Declaring a fixed array, indexing, walking it with a loop, and choosing sequential versus random access.",
        "slides": [
            "CS102-Lec12.pdf",
            "CS102-Lec13.pdf",
            "CS102_MT2_Review2026.pdf",
            "CS102-Lec26.pdf",
        ],
    },
    {
        "id": "functions",
        "order": 7,
        "focus": True,
        "focusRank": 4,
        "title": "Functions",
        "lectures": "Lectures 19–24",
        "blurb": "Prototype, definition, and call. Pass scalars by value. Pass an array so the function can change its elements.",
        "slides": [
            "CS102-Lec19.pdf",
            "CS102-Lec20.pdf",
            "CS102-Lec21.pdf",
            "CS102-Lec22.pdf",
            "CS102-Lec23.pdf",
            "CS102-Lec24.pdf",
            "CS102-Lec-CompileDebug.pdf",
            "CS102-Lec26.pdf",
        ],
    },
    {
        "id": "sorting",
        "order": 8,
        "focus": True,
        "focusRank": 5,
        "title": "Sorting and complexity",
        "lectures": "Lecture 25",
        "blurb": "How bubble sort and selection sort move elements, and why a linear scan is not the same cost as a quadratic double loop.",
        "slides": ["CS102-Lec25.pdf", "CS102-Lec-CompileDebug.pdf", "CS102-Lec26.pdf"],
    },
]

HOMEWORK = [
    {
        "id": "hw2",
        "title": "HW2 · Conversions and calculators",
        "folder": "hw/hw2",
        "alt": "hw/hw2_2nd",
        "units": ["expressions"],
        "legacy": False,
        "blurb": "Inches to yards, feet, and inches, plus a monthly payment calculator.",
        "skills": [
            "inches.cpp: integer division and modulo to split inches into yards, feet, and inches",
            "payment.cpp: a monthly payment from a formula, with cmath and iomanip",
            "Output that matches the checker character for character",
        ],
    },
    {
        "id": "hw3",
        "title": "HW3 · Days in a month",
        "folder": "hw/hw3",
        "alt": "hw/hw3_2nd",
        "units": ["conditionals"],
        "legacy": False,
        "blurb": "How many days are in a month of a given year, including leap years.",
        "skills": [
            "Compound conditions for 30-day and 31-day months",
            "if / else if / else, including a leap-year February",
            "months.cpp reads a month and a year and prints the day count",
        ],
    },
    {
        "id": "hw4",
        "title": "HW4 · Loops",
        "folder": "hw/hw4",
        "alt": "hw/hw4_2nd",
        "units": ["loops"],
        "legacy": False,
        "blurb": "Two loop programs: extremes in a list, and consecutive values that meet a test.",
        "skills": [
            "minmax.cpp: track the two highest and two lowest inputs",
            "diff1.cpp: count consecutive inputs that meet a condition",
            "Pick while or for based on whether you know the trip count",
        ],
    },
    {
        "id": "hw5",
        "title": "HW5 · Arrays",
        "folder": "hw/hw5",
        "alt": "hw/hw5_2nd",
        "units": ["arrays"],
        "legacy": False,
        "blurb": "Use an array index as data, instead of a long chain of if statements.",
        "skills": [
            "count.cpp: random access, counts[num + 9] for values from -9 to 9",
            "lineplot.cpp: sequential access, fill y[i] from a slope and intercept",
            "Know when the loop variable is the index and when the input is the index",
        ],
    },
    {
        "id": "hw6",
        "title": "HW6 · Nested loops",
        "folder": "hw/hw6",
        "alt": "hw/hw6_2nd",
        "units": ["nested", "arrays"],
        "legacy": False,
        "blurb": "Draw a grid, share a resource by priority, and scan exam scores.",
        "skills": [
            "grid.cpp: one loop for rows and an inner loop for columns",
            "pri.cpp: nested scans over requestors and priority order",
            "exams.cpp: a histogram plus a nested uniqueness check on the counts",
        ],
    },
    {
        "id": "hw7",
        "title": "HW7 · Kiosks",
        "folder": "hw/hw7",
        "alt": "hw/hw7_2nd",
        "units": ["functions", "arrays"],
        "legacy": False,
        "blurb": "Break a kiosk simulation into functions and pass the arrays those functions need.",
        "skills": [
            "Prototype, define, and call initArrays, getAndPrintMaxFreeRange, and the command handlers",
            "Pass the kiosks and customers arrays plus their lengths",
            "A contiguous free range is a linear scan; the statistics sit on top of that",
        ],
    },
    {
        "id": "portfolio",
        "title": "Portfolio · nested loops with arrays or strings",
        "folder": "hw/portfolio",
        "alt": None,
        "units": ["nested", "arrays", "strings"],
        "legacy": False,
        "blurb": "Your own program. The saved project is a 5-card draw game in pf2.cpp.",
        "skills": [
            "The guide requires nested loops and either arrays or strings",
            "pf2.cpp keeps a hand in arrays and compares categories across rounds",
            "Multiple inputs, and a branch you have actually executed",
        ],
    },
    {
        "id": "hw8",
        "title": "Practice HW8 · Candy Catcher",
        "folder": "hw/practice_hw8",
        "alt": None,
        "units": ["functions", "arrays", "strings", "sorting"],
        "legacy": False,
        "blurb": "A game built from functions, parallel arrays, and strings. The leaderboard has to come out in candy order.",
        "skills": [
            "Prototypes such as printLeaderboard(string players[], int candy[], int numplayers)",
            "Parallel arrays: name at i belongs with the candy count at i",
            "Ordering that leaderboard is not the Lecture 25 worksheet. Bubble and selection sort are in Lecture 25.",
        ],
    },
]


SLIDE_TITLES = {
    "CS102-Lec-CompileDebug.pdf": "Compile and debug",
    "CS102MT1-Review.pdf": "Midterm 1 review",
    "CS102_MT2_Review2026.pdf": "Midterm 2 review, 2026",
    "CS102-Lec26.pdf": "Lecture 26 · final review",
}

EXAMS = [
    {
        "id": "fa26-mt1",
        "semester": "Fall 2026",
        "semesterOrder": 0,
        "title": "Midterm 1 preview",
        "file": "materials/exams/CS102Fa26-MT1-preview.pdf",
        "solution": False,
        "note": "Official preview. Several programs are placeholders, not the full question.",
    },
    {
        "id": "fa26-mt2",
        "semester": "Fall 2026",
        "semesterOrder": 0,
        "title": "Midterm 2 preview",
        "file": "materials/exams/CS102Fa26-MT2-preview.pdf",
        "solution": False,
        "note": "Official outline. Tracing and coding prompts are redacted in this PDF.",
    },
    {
        "id": "fa26-mt2-sol",
        "semester": "Fall 2026",
        "semesterOrder": 0,
        "title": "Midterm 2 solutions",
        "file": "materials/exams/CS102Fa26-MT2-Sol.pdf",
        "solution": True,
        "note": "Solution PDF paired with the Fall 2026 midterm 2 preview.",
    },
    {
        "id": "fa24-mt1",
        "semester": "Fall 2024",
        "semesterOrder": 1,
        "title": "Midterm 1",
        "file": "materials/exams/CS102Fa24MT1-v1.pdf",
        "solution": False,
        "note": "Full paper. Useful tracing on expressions, conditionals, and loops.",
    },
    {
        "id": "fa24-mt1-sol",
        "semester": "Fall 2024",
        "semesterOrder": 1,
        "title": "Midterm 1 solutions",
        "file": "materials/exams/CS102Fa24MT1-v1-sol.pdf",
        "solution": True,
        "note": "Solutions for the Fall 2024 midterm 1.",
    },
    {
        "id": "fa24-mt2",
        "semester": "Fall 2024",
        "semesterOrder": 1,
        "title": "Midterm 2",
        "file": "materials/exams/CS102Fa24MT2-Print.pdf",
        "solution": False,
        "note": "Two coding problems: an increasing sequence, then matching evens.",
    },
    {
        "id": "fa24-mt2-sol",
        "semester": "Fall 2024",
        "semesterOrder": 1,
        "title": "Midterm 2 solutions",
        "file": "materials/exams/CS102Fa24MT2-Sol.pdf",
        "solution": True,
        "note": "Solutions for the Fall 2024 midterm 2.",
    },
    {
        "id": "fa20-mt2-practice",
        "semester": "Fall 2020",
        "semesterOrder": 4,
        "title": "Midterm 2 practice",
        "file": "materials/exams/CS102-20203-MT2-Practice.pdf",
        "solution": False,
        "note": "Fall 2020 practice midterm 2.",
    },
    {
        "id": "fa20-mt2",
        "semester": "Fall 2020",
        "semesterOrder": 4,
        "title": "Midterm 2",
        "file": "materials/exams/CS102-20203-MT2.pdf",
        "solution": False,
        "note": "Fall 2020 midterm 2.",
    },
    {
        "id": "fa20-mt2-sol",
        "semester": "Fall 2020",
        "semesterOrder": 4,
        "title": "Midterm 2 solutions",
        "file": "pages/mt2-20203-sol.md",
        "download": "materials/exams/mt2-20203-sol.html",
        "solution": True,
        "note": "HTML solutions, also saved as markdown.",
    },
    {
        "id": "fa20-mt2-practice-sol",
        "semester": "Fall 2020",
        "semesterOrder": 4,
        "title": "Midterm 2 practice solutions",
        "file": "pages/mt2-sample-sol.md",
        "download": "materials/exams/mt2-sample-sol.html",
        "solution": True,
        "note": "Solutions for the Fall 2020 practice midterm 2.",
    },
    {
        "id": "fa20-final-sol",
        "semester": "Fall 2020",
        "semesterOrder": 4,
        "title": "Final solutions",
        "file": "materials/exams/CS102-20203Final-Sol.pdf",
        "solution": True,
        "note": "Published final solutions. The Gradescope blank exam is not in this archive.",
    },
    {
        "id": "sp21-mt2",
        "semester": "Spring 2021",
        "semesterOrder": 3,
        "title": "Midterm 2",
        "file": "materials/exams/CS102-20211-MT2.pdf",
        "solution": False,
        "note": "Spring 2021 midterm 2.",
    },
    {
        "id": "sp21-mt2-sol",
        "semester": "Spring 2021",
        "semesterOrder": 3,
        "title": "Midterm 2 solutions",
        "file": "pages/mt2-20211-sol.md",
        "download": "materials/exams/mt2-20211-sol.html",
        "solution": True,
        "note": "HTML solutions, also saved as markdown.",
    },
    {
        "id": "sp21-final-sol",
        "semester": "Spring 2021",
        "semesterOrder": 3,
        "title": "Final solutions",
        "file": "materials/exams/CS102-20211-Final-Sol.pdf",
        "solution": True,
        "note": "Published final solutions. The Gradescope blank exam is not in this archive.",
    },
    {
        "id": "fa21-final-sol",
        "semester": "Fall 2021",
        "semesterOrder": 2,
        "title": "Final solutions",
        "file": "materials/exams/CS102-20213-Final-Sol.pdf",
        "solution": True,
        "note": "Published final solutions. The Gradescope blank exam is not in this archive.",
    },
    {
        "id": "mt1-prac",
        "semester": "Practice set",
        "semesterOrder": 5,
        "title": "MT1 practice problems",
        "file": "pages/mt1-prac1.md",
        "download": "materials/exams/mt1-prac1.html",
        "solution": False,
        "note": "Staff practice set linked from the midterm 1 page. Not a past exam paper.",
    },
]

# Non-solution exam whose drills should win over the solution twin.
DRILL_PRIMARY = {
    "fa26-mt2-sol": "fa26-mt2",
    "fa24-mt1-sol": "fa24-mt1",
    "fa24-mt2-sol": "fa24-mt2",
    "fa20-mt2-sol": "fa20-mt2",
    "fa20-mt2-practice-sol": "fa20-mt2-practice",
    "sp21-mt2-sol": "sp21-mt2",
}

NOTES = {
    "notes/CS_Midterm_1.md": ["loops", "arrays"],
    "notes/CS_Midterm_1_review_and_arrays.md": ["arrays", "loops"],
    "notes/CS_nested_loops_and_array_searching.md": ["nested", "arrays"],
    "notes/CS_102_and_CS_103_course_planning_and_midterm_prep.md": [],
}

LEGACY_PAGES = [
    "pages/hw1.md",
    "pages/hw2.md",
    "pages/hw3.md",
    "pages/hw4.md",
    "pages/hw5.md",
    "pages/hw6.md",
    "pages/hw7.md",
    "pages/hw8.md",
    "pages/hw9.md",
    "pages/hw10.md",
    "pages/pf1.md",
]


def slide_title(name: str) -> str:
    if name in SLIDE_TITLES:
        return SLIDE_TITLES[name]
    match = re.search(r"Lec(\d+)", name)
    if match:
        return f"Lecture {int(match.group(1))}"
    return name


def push_doc(docs: list[dict], rel: str, **kwargs) -> dict:
    path = SOURCE / rel
    text_pages = kwargs.pop("text_pages")
    record = {
        "id": kwargs.pop("id", doc_id_for(rel)),
        "kind": kwargs.pop("kind"),
        "title": kwargs.pop("title"),
        "file": rel.replace("\\", "/"),
        "download": kwargs.pop("download", rel.replace("\\", "/")),
        "units": kwargs.pop("units", []),
        "searchable": kwargs.pop("searchable", True),
        "legacy": kwargs.pop("legacy", False),
        "stale": kwargs.pop("stale", False),
        "solution": kwargs.pop("solution", False),
        "examId": kwargs.pop("examId", None),
        "pages": [
            {
                "n": page["n"],
                "anchor": page.get("anchor") or "",
                "text": page["text"][:12000],
            }
            for page in text_pages
        ],
    }
    record.update(kwargs)
    docs.append(record)
    return record


def main() -> None:
    docs: list[dict] = []
    questions: list[dict] = []
    gaps: list[str] = []

    slide_by_name: dict[str, str] = {}
    slide_dir = SOURCE / "materials" / "slides"
    for path in sorted(slide_dir.glob("*.pdf")):
        pages_raw = pdf_pages(path)
        text_pages = []
        for index, raw in enumerate(pages_raw, start=1):
            text = clean(raw)
            if not text:
                continue
            text_pages.append({"n": index, "text": text, "anchor": ""})
        rel = f"materials/slides/{path.name}"
        title = slide_title(path.name)
        if path.name == "CS102-Lec26.pdf":
            head = " ".join(page["text"][:400] for page in text_pages[:2]).lower()
            if "final" not in head and "review" not in head:
                gaps.append(
                    "Lecture 26 was filed as the final-review deck because it is the Week 15 slide after Lecture 25. The extracted title text did not contain the words final or review."
                )
        record = push_doc(
            docs,
            rel,
            kind="slide",
            title=title,
            text_pages=text_pages or [{"n": 1, "text": "", "anchor": ""}],
        )
        slide_by_name[path.name] = record["id"]

    unit_slide_ids: dict[str, list[str]] = {unit["id"]: [] for unit in UNITS}
    for unit in UNITS:
        for name in unit["slides"]:
            doc_id = slide_by_name.get(name)
            if not doc_id:
                gaps.append(f"Missing slide {name} for unit {unit['id']}.")
                continue
            if doc_id not in unit_slide_ids[unit["id"]]:
                unit_slide_ids[unit["id"]].append(doc_id)
            doc = next(item for item in docs if item["id"] == doc_id)
            if unit["id"] not in doc["units"]:
                doc["units"].append(unit["id"])

    # Syllabi
    for name, title, stale in (
        ("CS102Syllabus.pdf", "Syllabus, Fall 2026", False),
        ("CS102Syllabus_Fa24_from_docs.pdf", "Syllabus, Fall 2024 (stale copy)", True),
    ):
        rel = f"materials/syllabus/{name}"
        pages_raw = pdf_pages(SOURCE / rel)
        text_pages = [{"n": i, "text": clean(raw), "anchor": ""} for i, raw in enumerate(pages_raw, 1) if clean(raw)]
        push_doc(docs, rel, kind="syllabus", title=title, stale=stale, text_pages=text_pages)

    syllabus_pages = pdf_pages(SOURCE / "materials/syllabus/CS102Syllabus.pdf")
    grading_excerpt = ""
    if len(syllabus_pages) >= 7:
        grading_excerpt = excerpt(clean(syllabus_pages[6]), 900)

    # Exams
    exam_question_ids: dict[str, list[str]] = {exam["id"]: [] for exam in EXAMS}
    for exam in EXAMS:
        rel = exam["file"]
        path = SOURCE / rel
        if not path.exists():
            gaps.append(f"Missing exam file {rel}.")
            continue
        if rel.endswith(".pdf"):
            raw_pages = pdf_pages(path)
            text_pages = []
            for index, raw in enumerate(raw_pages, start=1):
                text = clean(raw)
                role = page_role(text)
                text_pages.append({"n": index, "text": text, "anchor": "", "role": role})
            record = push_doc(
                docs,
                rel,
                id=f"exam-{exam['id']}",
                kind="exam",
                title=f"{exam['semester']} · {exam['title']}",
                text_pages=[{"n": p["n"], "text": p["text"], "anchor": ""} for p in text_pages],
                solution=exam["solution"],
                examId=exam["id"],
            )
            for page in text_pages:
                if page["role"] != "body" or len(flat(page["text"])) < 80:
                    continue
                units = score_units(page["text"])
                qid = f"{exam['id']}-p{page['n']}"
                question = {
                    "id": qid,
                    "examId": exam["id"],
                    "docId": record["id"],
                    "page": page["n"],
                    "anchor": "",
                    "label": label_for(page["text"], page["n"]),
                    "units": units,
                    "tracing": bool(TRACING_RE.search(page["text"])),
                    "redacted": bool(REDACT_RE.search(page["text"])),
                    "excerpt": excerpt(page["text"]),
                    "solution": exam["solution"],
                }
                questions.append(question)
                exam_question_ids[exam["id"]].append(qid)
                if not units:
                    gaps.append(
                        f"No unit keyword match: {exam['semester']} {exam['title']} page {page['n']} ({question['label']})."
                    )
        else:
            text = path.read_text(encoding="utf-8", errors="replace")
            sections = md_sections(text)
            record = push_doc(
                docs,
                rel,
                id=f"exam-{exam['id']}",
                kind="exam",
                title=f"{exam['semester']} · {exam['title']}",
                download=exam.get("download", rel),
                text_pages=[{"n": s["n"], "text": s["text"], "anchor": s["anchor"]} for s in sections],
                solution=exam["solution"],
                examId=exam["id"],
            )
            for section in sections:
                if len(flat(section["text"])) < 80:
                    continue
                # Skip the document title section when it has no code and no question words.
                if section["n"] == 1 and "```" not in section["text"] and not re.search(r"\b(write|trace|output|function|array)\b", section["text"], re.I):
                    continue
                units = score_units(section["text"])
                qid = f"{exam['id']}-{section['anchor']}"
                question = {
                    "id": qid,
                    "examId": exam["id"],
                    "docId": record["id"],
                    "page": section["n"],
                    "anchor": section["anchor"],
                    "label": section["title"][:80],
                    "units": units,
                    "tracing": bool(TRACING_RE.search(section["text"])),
                    "redacted": bool(REDACT_RE.search(section["text"])),
                    "excerpt": excerpt(section["text"]),
                    "solution": exam["solution"],
                }
                questions.append(question)
                exam_question_ids[exam["id"]].append(qid)
                if not units:
                    gaps.append(
                        f"No unit keyword match: {exam['semester']} {exam['title']} section {section['title']}."
                    )

    # Codio homework guides and code
    hw_docs: dict[str, dict] = {}
    for hw in HOMEWORK:
        guide = SOURCE / hw["folder"] / "guide.md"
        guide_text = guide.read_text(encoding="utf-8", errors="replace")
        sections = guide_sections(guide_text)
        guide_doc = push_doc(
            docs,
            f"{hw['folder']}/guide.md",
            id=f"{hw['id']}-guide",
            kind="guide",
            title=hw["title"],
            units=list(hw["units"]),
            text_pages=[{"n": s["n"], "text": s["text"], "anchor": s["anchor"]} for s in sections],
        )
        code_ids = []
        project = SOURCE / hw["folder"] / "project"
        code_root = project if project.exists() else SOURCE / hw["folder"]
        for path in sorted(code_root.rglob("*")):
            if not path.is_file():
                continue
            if path.suffix.lower() not in {".cpp", ".h", ".hpp"}:
                continue
            if is_elf(path):
                continue
            rel = str(path.relative_to(SOURCE))
            source = path.read_text(encoding="utf-8", errors="replace")
            code_doc = push_doc(
                docs,
                rel,
                kind="code",
                title=path.name,
                units=list(hw["units"]),
                text_pages=[{"n": 1, "text": clean(source)[:20000], "anchor": ""}],
            )
            code_ids.append(code_doc["id"])
        alt_ids = []
        if hw["alt"]:
            alt_guide = SOURCE / hw["alt"] / "guide.md"
            if alt_guide.exists():
                alt_text = alt_guide.read_text(encoding="utf-8", errors="replace")
                same = hashlib.sha256(alt_text.encode()).hexdigest() == hashlib.sha256(guide_text.encode()).hexdigest()
                alt_sections = guide_sections(alt_text)
                push_doc(
                    docs,
                    f"{hw['alt']}/guide.md",
                    id=f"{hw['id']}-alt-guide",
                    kind="guide",
                    title=f"{hw['title']} (second Codio copy)",
                    units=list(hw["units"]),
                    searchable=not same,
                    text_pages=[{"n": s["n"], "text": s["text"], "anchor": s["anchor"]} for s in alt_sections],
                )
            alt_project = SOURCE / hw["alt"] / "project"
            alt_root = alt_project if alt_project.exists() else SOURCE / hw["alt"]
            for path in sorted(alt_root.rglob("*")):
                if path.is_file() and path.suffix.lower() in {".cpp", ".h", ".hpp"} and not is_elf(path):
                    rel = str(path.relative_to(SOURCE))
                    source = path.read_text(encoding="utf-8", errors="replace")
                    code_doc = push_doc(
                        docs,
                        rel,
                        kind="code",
                        title=f"{path.name} (second copy)",
                        units=list(hw["units"]),
                        text_pages=[{"n": 1, "text": clean(source)[:20000], "anchor": ""}],
                    )
                    alt_ids.append(code_doc["id"])
        instructions = SOURCE / hw["folder"] / "instructions.md"
        instruction_id = None
        if instructions.exists():
            inst = instructions.read_text(encoding="utf-8", errors="replace")
            if flat(inst) != flat(guide_text):
                inst_doc = push_doc(
                    docs,
                    f"{hw['folder']}/instructions.md",
                    id=f"{hw['id']}-instructions",
                    kind="guide",
                    title=f"{hw['title']} instructions",
                    units=list(hw["units"]),
                    text_pages=[{"n": 1, "text": clean(inst)[:20000], "anchor": "instructions"}],
                )
                instruction_id = inst_doc["id"]
        hw_docs[hw["id"]] = {
            "id": hw["id"],
            "title": hw["title"],
            "blurb": hw["blurb"],
            "skills": hw["skills"],
            "units": hw["units"],
            "legacy": False,
            "guideId": guide_doc["id"],
            "instructionId": instruction_id,
            "codeIds": code_ids,
            "altCodeIds": alt_ids,
            "altGuideId": f"{hw['id']}-alt-guide" if hw["alt"] else None,
        }

    # Legacy public writeups
    legacy_hw = []
    for rel in LEGACY_PAGES:
        text = (SOURCE / rel).read_text(encoding="utf-8", errors="replace")
        sections = md_sections(text)
        units = score_units(text)
        title = sections[0]["title"] if sections else Path(rel).stem
        record = push_doc(
            docs,
            rel,
            kind="page",
            title=title,
            units=units,
            legacy=True,
            text_pages=[{"n": s["n"], "text": s["text"], "anchor": s["anchor"]} for s in sections],
        )
        legacy_hw.append(
            {
                "id": f"legacy-{Path(rel).stem}",
                "title": title,
                "blurb": "Older semester, extra practice. This public writeup is not the Fall 2026 Codio assignment.",
                "skills": [],
                "units": units,
                "legacy": True,
                "guideId": record["id"],
                "instructionId": None,
                "codeIds": [],
                "altCodeIds": [],
                "altGuideId": None,
            }
        )
        if not units:
            gaps.append(f"Legacy writeup {rel} did not match a unit from its text.")

    # Other course pages
    exam_page_files = {exam["file"] for exam in EXAMS}
    skip_pages = exam_page_files | set(LEGACY_PAGES)
    for path in sorted((SOURCE / "pages").glob("*.md")):
        rel = f"pages/{path.name}"
        if rel in skip_pages:
            continue
        text = path.read_text(encoding="utf-8", errors="replace")
        sections = md_sections(text)
        title = sections[0]["title"] if sections else path.stem
        units = []
        if path.name in ("final-info.md", "mt2-info.md"):
            units = ["strings", "nested", "arrays", "functions", "sorting"]
        elif path.name == "mt1-info.md":
            units = ["expressions", "conditionals", "loops"]
        push_doc(
            docs,
            rel,
            kind="page",
            title=title,
            units=units,
            text_pages=[{"n": s["n"], "text": s["text"], "anchor": s["anchor"]} for s in sections],
        )

    # Notes
    note_units = {unit["id"]: [] for unit in UNITS}
    for rel, units in NOTES.items():
        text = (SOURCE / rel).read_text(encoding="utf-8", errors="replace")
        sections = md_sections(text)
        title = sections[0]["title"] if sections else Path(rel).name
        record = push_doc(
            docs,
            rel,
            kind="note",
            title=title,
            units=units,
            text_pages=[{"n": s["n"], "text": s["text"], "anchor": s["anchor"]} for s in sections],
        )
        for unit in units:
            note_units[unit].append(record["id"])

    # Recordings
    recordings = []
    csv_path = SOURCE / "materials/drive/LectureRecordings.csv"
    note = ""
    with csv_path.open(newline="", encoding="utf-8", errors="replace") as handle:
        rows = list(csv.reader(handle))
    if rows and not rows[0][0].strip().isdigit():
        note = rows[0][0].strip()
        rows = rows[1:]
    for row in rows:
        if not row or not row[0].strip():
            continue
        label = row[1].strip() if len(row) > 1 else ""
        url = label if label.startswith("http") else ""
        recordings.append({"lecture": row[0].strip(), "label": label, "url": url})
    push_doc(
        docs,
        "materials/drive/LectureRecordings.csv",
        kind="csv",
        title="Lecture recording links",
        text_pages=[{"n": 1, "text": csv_path.read_text(encoding="utf-8", errors="replace"), "anchor": ""}],
    )

    # Original site HTML, indexed lightly so search can find it, titled as original HTML.
    for path in sorted((SOURCE / "materials/site-html").glob("*.html")):
        rel = f"materials/site-html/{path.name}"
        text = html_main_text(path)
        push_doc(
            docs,
            rel,
            kind="html",
            title=f"Original HTML · {path.stem}",
            searchable=False,
            text_pages=[{"n": 1, "text": text[:15000], "anchor": ""}],
        )

    # File inventory
    files = []
    skipped_elf = []
    for dirpath, dirnames, filenames in os.walk(SOURCE):
        dirnames[:] = [name for name in dirnames if name not in {".git"}]
        for name in filenames:
            path = Path(dirpath) / name
            rel = str(path.relative_to(SOURCE)).replace("\\", "/")
            if rel.endswith(".tar.gz"):
                continue
            if "/.codio" in f"/{rel}" or rel.endswith(".codio") or "/.settings/" in f"/{rel}":
                continue
            if "/.guides/secure" in f"/{rel}":
                continue
            if is_elf(path):
                skipped_elf.append(rel)
                continue
            kind = path.suffix.lower().lstrip(".") or "file"
            files.append({"path": rel, "bytes": path.stat().st_size, "kind": kind})
    files.sort(key=lambda item: item["path"])
    if skipped_elf:
        gaps.append(
            "Compiled Codio binaries were left out of the site ("
            + ", ".join(sorted(skipped_elf))
            + "). The .cpp sources are included."
        )

    gaps.extend(
        [
            "HW1a (DivAndMod) and HW1b (Expressions) were not in the archive.",
            "Gradescope’s interactive sample finals and the Codio labs are not in this drop. The published final solution PDFs for Fall 2020, Spring 2021, and Fall 2021 are included.",
            "No Codio assignment is only about strings. Portfolio and Practice HW8 are the string practice in this archive.",
            "No Codio assignment teaches bubble sort or selection sort. Lecture 25 is the source. Practice HW8 only asks for a leaderboard in candy order.",
            "The Fall 2026 midterm preview PDFs redact program text (placeholders such as “Code to trace”). They are not a substitute for the paper you sat.",
            "There is no Fall 2026 midterm 1 solution file in the archive.",
            "Lecture recordings are Zoom links in LectureRecordings.csv. The videos were not downloaded.",
            "The Fall 2026 syllabus grading table did not extract as percentages. Read syllabus page 7 in the viewer. The letters F through A and the row 0–9 are what the text extractor returned.",
            "The corpus README mentions CSCI 104 practice exams under materials/exams. Those files are not in this archive.",
            "Second Codio folders (*_2nd) are included as alternate copies. Search skips a second guide when its text matches the first.",
        ]
    )

    # Drills: tracing questions, preferring the exam over its solution twin.
    primary_has_tracing = set()
    for question in questions:
        if question["tracing"] and not question["solution"]:
            primary_has_tracing.add(question["examId"])
    drills = []
    for question in questions:
        if not question["tracing"]:
            continue
        primary = DRILL_PRIMARY.get(question["examId"])
        if primary and primary in primary_has_tracing:
            continue
        drills.append(question["id"])

    unit_question_ids: dict[str, list[str]] = {unit["id"]: [] for unit in UNITS}
    for question in questions:
        for unit in question["units"]:
            if unit in unit_question_ids:
                unit_question_ids[unit].append(question["id"])

    units_out = []
    for unit in UNITS:
        hw_ids = [hw["id"] for hw in HOMEWORK if unit["id"] in hw["units"]]
        legacy_ids = [hw["id"] for hw in legacy_hw if unit["id"] in hw["units"]]
        units_out.append(
            {
                "id": unit["id"],
                "order": unit["order"],
                "focus": unit["focus"],
                "focusRank": unit["focusRank"],
                "title": unit["title"],
                "lectures": unit["lectures"],
                "blurb": unit["blurb"],
                "slideIds": unit_slide_ids[unit["id"]],
                "hwIds": hw_ids,
                "legacyHwIds": legacy_ids,
                "noteIds": note_units[unit["id"]],
                "questionIds": unit_question_ids[unit["id"]],
            }
        )

    exams_out = []
    for exam in EXAMS:
        exams_out.append(
            {
                "id": exam["id"],
                "semester": exam["semester"],
                "semesterOrder": exam["semesterOrder"],
                "title": exam["title"],
                "docId": f"exam-{exam['id']}",
                "solution": exam["solution"],
                "note": exam["note"],
                "questionIds": exam_question_ids[exam["id"]],
            }
        )

    catalog = {
        "course": "CSCI 102",
        "term": "Fall 2026",
        "instructor": "Mark Redekopp",
        "final": {
            "when": "Saturday, December 12, 2026, 11:00 a.m. Pacific",
            "where": "THH 101",
            "minutes": 75,
            "format": "In person, on paper, closed book and closed notes. Mostly multiple choice (tracing and concepts) and fill-in-the-blank coding, plus one question written from scratch.",
        },
        "gradingExcerpt": grading_excerpt,
        "units": units_out,
        "homework": list(hw_docs.values()) + legacy_hw,
        "docs": docs,
        "questions": questions,
        "drills": drills,
        "exams": exams_out,
        "recordings": recordings,
        "recordingNote": note,
        "files": files,
        "gaps": gaps,
    }

    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(catalog, ensure_ascii=False), encoding="utf-8")

    print(f"wrote {OUT} ({OUT.stat().st_size} bytes)")
    print(f"docs {len(docs)} questions {len(questions)} drills {len(drills)} files {len(files)}")
    for unit in units_out:
        print(
            f"  {unit['id']}: slides {len(unit['slideIds'])} hw {len(unit['hwIds'])} "
            f"legacy {len(unit['legacyHwIds'])} notes {len(unit['noteIds'])} questions {len(unit['questionIds'])}"
        )
    missing = [unit["id"] for unit in units_out if not unit["slideIds"] or not unit["hwIds"]]
    quiet = [unit["id"] for unit in units_out if not unit["questionIds"]]
    if missing:
        raise SystemExit(f"units missing slides or homework: {missing}")
    if quiet:
        print("units with no exam-question match:", ", ".join(quiet))


if __name__ == "__main__":
    main()
