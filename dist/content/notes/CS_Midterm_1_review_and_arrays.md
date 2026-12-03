# CS - Midterm 1 review and arrays

Mon, 5 Oct 26

### Exam Logistics (Wednesday)

- Attend registered lecture section only: 1pm and 2pm sections cannot swap
- No questions during exam: write a reasonable assumption in the right margin instead
- Stay seated until 2:50 even if finished early
- Exam printed double-sided; extra scratch page at the back to rip off
- Bring pencil and eraser; fill checkboxes fully shaded, not dotted or circled
- Math library and IO manipulator functions provided: no need to memorize

### Exam Structure (4 Pages)

- Page 1: general knowledge + multiple choice
  - Identify correct variable type (int, double, char, etc.)
  - True/false and single-answer questions
- Page 2: trace cout output, choose correct output per line
- Page 3: two tracing/analysis questions
  - Predict output from given data
  - Explain what code will do
- Page 4: write two small programs from a partial template (20 min recommended)

### Review Resources

- Optional lab this week: attend for TA help, skip if confident; attendance credit given to all
- Recorded review session available: strongly encouraged to watch
- Live review session tonight at 7pm, CHS Science Building
- Midterm 1 practice exam (questions removed) in shared folder: same structure as real exam

### Arrays: Key Concepts

- Declaration: int scores[140] allocates 140 integers in one line
- Indexing starts at 0; last legal index is size minus 1
  - Array of size 10: legal indexes are 0 to 9
- Access one element at a time using an index (variable, literal, or expression)
  - Nested brackets evaluate inside-out: scores[scores[1]] resolves inner first
- Arrays + loops are natural partners: loop handles repetitive access/initialization
- Array size must be a compile-time constant, not a runtime variable
  - Workaround: declare a large array, ask user how many elements to actually use

### Golden Rule and Common Errors

- Stay in bounds: going outside 0 to (n-1) causes crashes or garbage output
  - Use < not <= in loop conditions to avoid off-by-one errors
  - Validate user input with an if statement before using it as an index
- Uninitialized arrays contain garbage: always initialize before use
- Fibonacci example: general formula fib[k] = fib[k-1] + fib[k-2] breaks at k=0 and k=1
  - Fix: set fib[0] = 1 and fib[1] = 1 outside the loop; start loop at index 2
- Pre vs. post increment (not on Wednesday's midterm, possible on midterm 2):
  - y = x++ + 5: evaluates expression first, then increments x
  - y = ++x + 5: increments x first, then evaluates expression

---
https://notes.granola.ai/d/ce9c7219-8af1-4c7a-874b-427beda0328cMeeting Title: Exam review and lab updates
Date: Oct 5
Meeting participants: Dara

Transcript:

