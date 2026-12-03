# CS - nested loops and array searching

Mon, 26 Oct 26

### Exam Prep Guidance

- Nested loops are the last tested topic on the upcoming exam
- Study first, then use sample exams as timed practice (15-20 min per problem)
- For general knowledge checks: focus on slide content, especially highlighted material
- Fixed-size arrays are a likely multiple choice topic
  - Arrays must be declared with a constant size
  - Common pattern: declare oversized array, ask user how many elements to actually use

### The “Find” Pattern

- Core strategy: generate all options, test each against criteria, save matches
  - Loop through every index to generate candidates
  - Use an if to check whether the current element matches the target
  - Save or output matches; skip non-matches
- Linear search for a target value in an array:
  - Return the index i if found; return -1 if not found
  - Can stop early (break) when found; must exhaust the array to confirm absence
- Two clean implementations for tracking the result:
  - Boolean found: initialize to false, set to true on match, print -1 only if (!found) after the loop
  - Integer index: initialize to -1, update to i on match, print index unconditionally after the loop
- Same pattern applies to: finding max/min, counting evens, any per-element check

### Nested Loops and Pair Generation

- Three canonical pair-generation categories:
  1. Order doesn’t matter, no self-pairs: inner loop starts at i+1
  2. Order matters, no self-pairs: inner loop starts at 0, skip with if (i != k)
  3. Order matters, self-pairs allowed: inner loop starts at 0, no if needed
- Uniqueness check maps to category 1 (order doesn’t matter, no self-pairs)
  - Outer loop picks each element; inner loop scans only elements after it
  - Elements before are already proven unique, no need to recheck

### Uniqueness Check: Coding Walkthrough

- Boolean all_unique initialized to true
- Nested loops: outer i from 0 to n, inner k from i+1 to n
- Compare values (data\[i\] == data\[k\]), not indexes
- On match: set all_unique = false, break inner loop
- Check all_unique again in outer loop: if false, break outer loop too
  - break only exits one loop at a time; need one break per loop level
- Print result after all loops: if (!all_unique) → not unique, else → all unique

### Next Steps

- **Complete the uniqueness check coding exercise**

  Click "mark" to verify the solution passes the test cases before Wednesday's class.

- **Study slides and attempt timed sample exams**

  Focus on highlighted content; set 15-20 min per problem once feeling confident.
---
https://notes.granola.ai/d/0ab0f709-f232-4f11-92ad-5b6a3d62e4edMeeting Title: CS 102 lecture: nested loops and array searching
Date: Oct 26
Meeting participants: Dara

Transcript:
