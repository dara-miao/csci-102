# CS Midterm 1

Wednesday, 30 Sep 26

### Midterm Exam Logistics

- Exam: Wednesday next week, same time, Harris 101 (45 minutes)
- Paper exam only: bring pencil and eraser, no other materials needed
- Close book, close notes
- Multiple choice + code tracing + one from-scratch coding problem
- Scratch paper provided but not graded; all answers must be on the exam pages
- No questions during exam: state assumptions in the margin if needed
- Stay the full 45 minutes to avoid disrupting others
- Accommodations: arrange testing center ticket for that day

### Deadlines and Late Work

- Homework 4 (on loops): due Sunday
- Late homework accepted through Tuesday night (night before exam)
- No late credit accepted after Tuesday

### Exam Prep Resources

- Gradescope: scope-based sample exam (timed practice recommended)
- Fall 2024 past exam available on the course info page
- ED Stem: reset and redo problems; unfinished lab exercises also useful
- Best strategy: study first, then take a sample exam under timed conditions (45-50 min), no notes
  - Identify weak spots, study more, repeat with the next sample
- Review sessions:
  - Undergrad TA session: Monday 6pm (room TBD)
  - Instructor session: likely Sunday via Zoom, ~45-60 min; will record if possible

### Loops: Key Concepts and Common Mistakes

- For loops and while loops are interchangeable; neither can do something the other cannot
  - For loops suit known iteration counts; while loops suit unknown counts
- De Morgan’s Law: distributing a NOT flips AND to OR (and vice versa)
  - Example: !(X == -1 || Y == -1) is equivalent to X != -1 && Y != -1
  - Common error: using OR instead of AND when negating a compound condition
- Common infinite loop mistakes:
  - Forgetting the update statement (e.g., i never increments)
  - Using = (assignment) instead of == (equality check) in a while condition
  - Counting down but writing i++ instead of i--
  - Using != with a step size that skips the target value (e.g., i += 2, stopping at != 5)
- Always initialize variables before use; uninitialized sum or count produces garbage results

### Arrays: Introduction

- Array: named collection of same-type variables, accessed by index (zero-based)
- Declared with type, name, and size in square brackets: int scores[140]
  - Allocates all 140 variables in one line, contiguous in memory
- Access one element at a time using an index variable, typically with a loop
  - Loop index runs 0 to n-1; change just the size constant to scale up
- Arrays cannot mix types (no half-int, half-double arrays)

### Next Steps

- **Complete Homework 4 (loops) by Sunday**
- **Submit any missing late homework by Tuesday night**
  - Last chance for late credit before the exam.
- **Practice with timed sample exams on Gradescope and Fall 2024 PDF**
  - Study first, then simulate exam conditions with a 45-50 min timer, no notes.
- **Attend review sessions: Monday 6pm (TA) and likely Sunday via Zoom (instructor)**
  - Recording will be available if unable to attend live.

---
https://notes.granola.ai/d/03330252-5522-4aef-87dc-1511b4cfa5bbMeeting Title: CS Midterm 1
Date: Sep 30
Meeting participants: Dara

Transcript:

