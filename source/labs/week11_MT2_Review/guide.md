# Week 11 - MT2 Review (Codio guide)

<!-- guide page 1 -->
1. Week 11 - MT2 Review
MT2 Review
This lab is more open-ended. As you have many practice problems from sample MTs, homeworks, in-class exercises, and problems from the recommended textbook, we will review some key concepts. After that, you can pick specific problems from the sample midterms to review.

---

<!-- guide page 2 -->
2. Basic Concept Review
Recall our basic PIPO approach:
Prompt (often optional in our programs)
Input
Process
Output
Input
If you can�t get the input correctly, you won�t be able to process it.
First, remember that cin skips leading whitespace and stops at trailing whitespace. In this way, many inputs on the same line or split over multiple lines will make no difference to cin. See the examples below:
Getting input generally falls under 1 of 3 approaches:
1. Fixed number of inputs
If there is a fixed (constant) amount of input, use a single cin to get all of the necessary inputs, or get each input with a separate cin.
Example: Enter 2 doubles and 1 integer:
double x, y; int z;
cin >> x >> y >> z;

or
double x, y; int z;
cin >> x;
cin >> y;
cin >> z;

Either of these code snippets would process either of these inputs successfully:
1.5 2.25 6

or
1.5
2.25
6

2. Arbitrary amount of input values
Because any amount of input is possible, there are usually special values (aka sentinel values or delimeters) that you must look for to know when to stop. The general approach is to use a while loop to keep reading input until the sentinel value is input. For example, 0 or negative numbers are commonly used sentinels.
Example - Read in any number of integers until 0 is entered:
2 -9 15 33 7 -6 1 0

Common solutions to reading in these inputs is:
Get the first input and then use a while loop whose condition checks for the sentinel value(s) and which processes the value and then reads in the next input at the bottom of the loop just before returning to the top to check if that input is the sentinel. This is often the easiest approach.
As a group sketch out the skeleton of how the code would look to read in the sequence of integers above, stopping when 0 is input.
Perform the cin input statement at the top of the loop. This can be more complicated since we:
need to ensure we get in the loop the first time. This can be done by setting the variable involved in the condition to a value that will ensure the condition is true.
usually must avoid processing the sentinel when it is input.
int x = -1; // set to a non-zero value
while( x != 0 ) {
  cin >> x; // get the input
  if( x != 0){
      // process x only if it 
      // is not the sentinel
  }
}

3. Fixed number of input values
In this approach, usually an initial input value is provided to indicate how many more input values will be provided.
Example - The first input will indicate how many more inputs are provided:
5
1
2
3
4
5

or
7
3 6 9 12 15 18 21

Once the initial input is given, typically a for loop can be used to iterate that many times.
int n;
cin >> n;
for(int i=0; i < n; i++) {
  int x;
  cin >> x;  // get the next input
  // process the input
}


PreviousNext

---

<!-- guide page 3 -->
3. HW Review
Grid
When printing a row of the grid like:
|--|--|--|
the repetitive pattern was either: |-- with one final | or --| with a first | at the beginning.
Each row actually consisted of 2 rows, but again we had a choice:
|--|--|--|
|  |  |  |

with a final
|--|--|--|

or
|  |  |  |
|--|--|--|

preceded by a starting
|--|--|--|

Sketch out the basic structure (loops and high level actions like print |--) of what this code would look like
PreviousNext

---

<!-- guide page 4 -->
4. Additional Practice
There are 3 practice problems (skeletons) given in the file tree. Your TA may choose 1 or 2 to go through, or leave open time for you to work on these while they check your Portfolios.
The instructions are in the comments of the skeleton files. So, just open the file to get started.
They are all reasonably straightforward but help your practice key abilities.
Solutions are in the sol folder.
Letters
Open letters.cpp.
Practices strings and character computations.
Points
Open points2.cpp
Practices basic math operations (div and mod).
Count_Duplicates
Open count_duplicates.cpp
Practices basic iteration and �search� code.
PreviousNext

---

<!-- guide page 5 -->
5. Q&A and Sample MT2s
Q&A and Sample MT2s
The remainder of the lab is open to Q&A.
You can ask the TAs to go through any of the solutions of the Sample MT2 available at the following locations:
Solutions
Sample MT2 (MT2-Sample) Handout , Solution
Fall 2020 MT2 (MT2-Sample-20203): Handout , Solution
Spring 2021 MT2 (MT2-Sample-20211): Handout , Solution
Fall 2024 MT2 Handout , Solution
Mark as CompletedPreviousBack to dashboard