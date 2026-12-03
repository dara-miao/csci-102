<!-- page 0 -->
Current layout: 1 Panel with tree
1. Introduction
In this homework you will develop a program to determine how many days are in a given month of a particular year (taking leap years into account). This program will give you practice writing compound conditions and using if…else (and else if) statements.
You can click the table-of-contents icon located at the top right hand corner of the guide to jump between pages.
Academic Integrity
Please review the policies in the syllabus about allowed use of external resources (generative AI tools or plugins, collaboration and help from other students, etc.). You will do the best in this and future courses if you start early and struggle with the assignment, trying to do it on your own with only help from course staff.
Submission
Once you feel your code is correct, you can run each test. All points you earn for this assignment come from these tests. You may review the output report from each test. If it indicates failures, you should attempt to fix the issues and rerun the test. The report will indicate what inputs where used that failed to lead to correct behavior so that you can duplicate it yourself by running from the terminal.
Important
Once you are happy with your programming assignment you must “Mark as Complete” in order to stop the clock and avoid any late penalties. The only way to submit an assignment on time is to mark it as complete before the deadline.
Very Important: It is possible to re-open your assignment for resubmission if you decide to keep working after you have marked it as complete. However, if you do this after the due date you will incur penalties as specified in the syllabus.
Click next to begin…
Next

---

<!-- page 1 -->
Current layout: 3 Panels with treePanel 0: opened file months.cppPanel 1: terminal command:
2. Leap Year
The Program
Your program should ask the user to enter:
a month (1-12 representing January-December, respectively) and
a year
Your program should then output how many days are in that month. The main challenge of this program is to correctly output the days in February based on the year (i.e. taking leap-years into account). The rules for whether a year is a leap-year are given as:
There is a leap year every year whose number is perfectly divisible by four - except for years which are both divisible by 100 and not divisible by 400. The second part of the rule affects century years. For example; the century years 1600 and 2000 are leap years, but the century years 1700, 1800, and 1900 are not. (source https://www.wwu.edu/skywise/leapyear.html )
Examples:
The input: 2 2016 should output 29
The input: 1 2017 should output 31
The input: 11 2017 should output 30
To help decompose the problem we recommend you first attempt to determine if the given year is a leap year and set some bool variable to true or false appropriately (and for debugging purposes, print out that result to ensure you are identifying leap years correctly).
Note: In fact, this would be a great place to use a function (i.e. a separate code unit that could determine that result), but we have not learned about functions quite yet. Don’t worry, we will get there soon!
At that point, using the leap year Boolean you computed and the month that was input, you should be able to fairly easily determine the days in the given month. So, by decomposing the problem into subproblems that we can solve one at a time, it should make writing the overall program easier.
Idioms Used
Study and consider how to use some or all of the following idioms:
Parallel Cases (Lookup-table)
Sequential Cases (Decision-Tree)
Other Requirements
You SHOULD NOT prompt the user but simply start with a cin. Providing a prompt with a cout statement will confuse our grading scripts.
The user should type in the month and year with a space separating them. You may assume the user will follow this format.
If the user types in a month outside of the range 1-12 you should output -1.
You should indent your code properly (i.e. one additional indentation level for the code inside each new set of {...}) and add some basic comments as to certain sections of code are trying to do at a high level. This commenting and indenting will be worth a few points on the assignment.
Please post any questions on our Q&A website.
Graded Tests
Months Testcases 1
Check It!
LAST RUN on 9/24/2026, 7:21:47 PM
Check 1 passed
Check 2 passed
Months Testcases 2
Check It!
LAST RUN on 9/24/2026, 4:00:35 PM
Check 1 passed
Check 2 passed
Check 3 passed
Check 4 passed
Months Testcases 3
Check It!
LAST RUN on 9/24/2026, 7:21:51 PM
Check 1 passed
Check 2 passed
Check 3 passed
Check 4 passed
Check 5 passed
Check 6 passed
Check 7 passed
Check 8 passed
Check 9 passed
Check 10 passed
Check 11 passed
Important:
Be sure to mark your assignment complete to get credit!. Failure to do so will lead to 0 points on the assignment.
Mark as UncompletedPreviousBack to dashboard