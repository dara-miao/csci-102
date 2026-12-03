<!-- page 0 -->
Current layout: 1 Panel with tree
1. Intro
In this homework you will develop programs to use an array to count the of occurrences of certain numbers. While this task could be done without an array, it would require MANY, MANY if statements to check for all the possibilities. Instead, you should find that using an array with simple arithmetic expressions to choose the index of the element you want to update will lead to an elegant, simple approach.
You can click the table-of-contents icon located at the top right hand corner of the guide to jump between pages.
Academic Integrity
Please review the policies in the syllabus about allowed use of external resources (generative AI tools or plugins, collaboration and help from other students, etc.). You will do the best in this and future courses if you start early and struggle with the assignment, trying to do it on your own with only help from course staff.
Submission
Once you feel your code is correct, you can run each test. The vast majority of points you earn for this assignment come from these tests. You may review the output report from each test. If it indicates failures, you should attempt to fix the issues and rerun the test. The report will indicate what inputs where used that failed to lead to correct behavior so that you can duplicate it yourself by running from the terminal.
Important
Once you are happy with your programming assignment you must “Mark as Complete” in order to stop the clock and avoid any late penalties. The only way to submit an assignment on time is to mark it as complete before the deadline.
Next

---

<!-- page 1 -->
Current layout: 3 Panels with tree
2. LinePlot
Program 1 - Line Plot - Sequential Access
Background: Sequential vs. Random Access
When using arrays, two access patterns are the most common: sequential or random access. Sequential access corresponds to looping through all the elements of the array (usually from index 0 to n-1) and performing some operation on each element. Typically, this is embodied in C++ as:
// Assume an array named 'data' of size, n.

// sequential access pattern
for(int i=0; i < n; i++) {
  // do something with data[i]
}

An alternate access pattern is random access. In this case, we may visit any index in any order, often based on user input. The key is generating or finding the appropriate index that we want to visit. While we may still have a loop, the loop is not to visit each entry in the array but to get the appropriate index.
// Assume an array named 'data' of size, n.

// random access pattern
while( /* condition to keep processing */) {
  // get/compute an index, i (e.g. cin >> i; )
  // do something with data[i]
}

In this program, you will write a program to allow the user to enter integer values for the slope (
𝑚
) and y-intercept (
𝑏
) of a line. Then, they will enter integer values 
𝑥
0
 followed by 
𝑥
1
 representing a range of x values: 
[
𝑥
0
,
𝑥
1
]
We guarantee the range of 
[
𝑥
0
,
𝑥
1
]
 will be less than 100.
Your job is then to fill an array with the corresponding 
𝑦
 values for each integer in the range 
[
𝑥
0
,
𝑥
1
]
. Note that arrays start indexing at 
0
, while we want to start calculating 
𝑦
 values from 
𝑥
=
𝑥
0
. So,
index 
0
 of the array should store 
𝑦
(
𝑥
0
)
,
index 
1
 should sore 
𝑦
(
𝑥
0
+
1
)
, …
… until we compute 
𝑦
(
𝑥
1
)
.
So if the user inputs:
𝑥
0
=
3


𝑥
1
=
6


𝑚
=
2


𝑏
=
1
We would want to compute:
𝑓
(
𝑥
=
3
)
=
2
∗
3
+
1
=
7


𝑓
(
𝑥
=
4
)
=
2
∗
4
+
1
=
9


𝑓
(
𝑥
=
5
)
=
2
∗
5
+
1
=
11


𝑓
(
𝑥
=
6
)
=
2
∗
6
+
1
=
13
But then store those values in an array (where indexing always starts at 
0
):
𝑦
[
0
]
=
𝑓
(
𝑥
=
3
)
=
7


𝑦
[
1
]
=
𝑓
(
𝑥
=
4
)
=
9


𝑦
[
2
]
=
𝑓
(
𝑥
=
5
)
=
11


𝑦
[
3
]
=
𝑓
(
𝑥
=
6
)
=
13
And then we would printout the contents of that array.
Part of the challenge is to generate the x values and the array index values appropriately. It may help to try to think of the general formula for how you could convert an 
𝑥
 value to the corresponding index in the array where 
𝑓
(
𝑥
)
 should be stored. Or, in reverse, how could you convert an index from the array to the 
𝑥
 value the it corresponds to.
Finally, in C/C++, arrays do NOT remember their size/length. You cannot call .size() on an array (only a string has a .size() function). ==**So based on 
𝑥
0
 and $x1`, can you deduce a formula/expression to determine how many array entries will be in use?
To pass the tests, you must:
perform necessary inputs
use a sequential loop to fill in the necessary elements of the y array with the appropriate values based on the slope and intercept.
Complete the initialization and condition for the provided loop that outputs the results.
lineplot
Check It!
LAST RUN on 10/26/2026, 10:02:17 AM
Check 1 passed
Check 2 passed
Check 3 passed
PreviousNext

---

<!-- page 2 -->
Current layout: 3 Panels with treePanel 0: opened file count.cppPanel 1: terminal command:
3. Count
Program 2 - Counting Occurrences of numbers [-9 to +9] - Random access
Background: Sequential vs. Random Access
When using arrays, two access patterns are the most common: sequential or random access. Sequential access corresponds to looping through all the elements of the array (usually from index 0 to n-1) and performing some operation on each element. Typically, this is embodied in C++ as:
// Assume an array named 'data' of size, n.

// sequential access pattern
for(int i=0; i < n; i++) {
  // do something with data[i]
}

An alternate access pattern is random access. In this case, we may visit any index in any order, often based on user input. The key is generating or finding the appropriate index that we want to visit. While we may still have a loop, the loop is not to visit each entry in the array but to get the appropriate index.
// Assume an array named 'data' of size, n.

// random access pattern
while( /* condition to keep processing */) {
  // get/compute an index, i (e.g. cin >> i; )
  // do something with data[i]
}

In the following program, think about what we could use an array for and which of the two access patterns would be most appropriate.
Description & Requirements
In this program, the user will enter two digit positive and negative integers (i.e. -99 to +99). The program should only count the number of occurrences of each integer in the range [ -9 to +9 ], inclusive (i.e. the number of times -9 is entered, the number of times -8is entered, etc.). When the user types 100 or -100 the program should exit and print out the statistics of how many times each integer between [ -9 and +9 ] occurred as well as how many numbers outside the range of [ -9 to +9 ] occurred.
You may assume the user will never type in a number that has magnitude (absolute value) of 101 or more.
Hints: Arrays act like tables mapping an index to some desired value. Here we want to map the integer we receive -9 to +9 to the number of times that value was entered. However, array indexing must be 0 to n-1 (indexes cannot be negative). Can you do some math to convert a value in the range [-9 +9] to [0-18].
Other Requirements
You must use an array to store the counts of the numbers between -9 and +9.
You may only allocate at most 5 NON-array, variables (though you can likely do it with less). Besides the array mentioned in the previous bullet, you should ONLY allocate another array if it is necessary. Points WILL be deducted if you introduce other arrays that are not necessary.
There is no upper bound on how many values the user may enter before 100 or -100 is input. It may seem like you need array to store the input values, but if you can process an input immediately and do not need it again, you don’t need an array to store the values. Just process them and move on. Consider what the needs are for this program.
Your output should list each number from -9 to +9 on a separate line followed by a colon and a space (:) and then the number of times that number was entered (i.e. number of occurrences). After printing out those 19 lines, you should output a final line that reads Out Of Range: n where n is the actual number of values that were entered but outside the range -9 to +9. You must follow this format or our auto checker will not work and you will lose points. No partial credit will be assigned after the fact if your submission doesn’t follow this format.
Example 1
(Note: Ignore Codio’s strange color usage of values below.)
If the user entered:
-10 -1 5 7 99 5 100

Your program should output exactly the lines:
-9: 0
-8: 0
-7: 0
-6: 0
-5: 0
-4: 0
-3: 0
-2: 0
-1: 1
0: 0
1: 0
2: 0
3: 0
4: 0
5: 2
6: 0
7: 1
8: 0
9: 0
Out Of Range: 2

This output results because the number -1 is entered once, 5 is entered twice, 7 is entered once, and the other 2 numbers are outside the range of -9 to +9. 100 causes the program to exit and is NOT counted.
Example 2
If the user entered:
-10 -1 9 -10 2 7 -5 5 -1 -7 -4 -3 -10 -7 -3 -12 -1 3 9 -11 -100

Your program should output exactly the lines:
-9: 0
-8: 0
-7: 2
-6: 0
-5: 1
-4: 1
-3: 2
-2: 0
-1: 3
0: 0
1: 0
2: 1
3: 1
4: 0
5: 1
6: 0
7: 1
8: 0
9: 2
Out Of Range: 5

Example 3
If the user entered:
-3 8 5 -9 9 -3 -6 10 -2 3 -11 -7 11 5 -6 0 8 0 -4 11 100

Your program should output exactly the lines:
-9: 1
-8: 0
-7: 1
-6: 2
-5: 0
-4: 1
-3: 2
-2: 1
-1: 0
0: 2
1: 0
2: 0
3: 1
4: 0
5: 2
6: 0
7: 0
8: 2
9: 1
Out Of Range: 4

Be sure to indent your code correctly and add comments describing major chunks of your code.
Idioms Used
Study and consider how to use some or all of the following idioms:
Map
Selection
Testcases
Count Basic Testcases
Check It!
LAST RUN on 10/26/2026, 10:04:15 AM
✅ Compilation success

***Running Test CountBasicTest1***
✅ Test passed!

***Running Test CountBasicTest2***
✅ Test passed!

***Running Test CountBasicTest3***
✅ Test passed!
Count Advanced Testcases
Check It!
LAST RUN on 10/26/2026, 10:04:17 AM
✅ Compilation success

***Running Test CountAdvancedTest***
✅ Test passed!

***Running Test CountNothingTest***
✅ Test passed!
Mark Your Assignment Complete!
Important:
Be sure to mark your assignment complete to get credit!. Failure to do so will lead to 0 points on the assignment.
Mark as UncompletedPreviousBack to dashboard