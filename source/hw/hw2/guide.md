<!-- page 0 -->
Current layout: 1 Panel with tree
1. Introduction
In this homework you will develop a program to convert an amount of inches to its corresponding yards-feet-inches representation, and a program to find the monthly load payment amount.
You can click the table-of-contents icon located at the top right hand corner of the guide to jump between pages.
Academic Integrity
Please review the policies in the syllabus about allowed use of external resources (generative AI tools or plugins, collaboration and help from other students, etc.). You will do the best in this and future courses if you start early and struggle with the assignment, trying to do it on your own with only help from course staff.
Submission
Once you feel your code is correct, you can run each test. The vast majority of points you earn for this assignment come from these tests. You may review the output report from each test. If it indicates failures, you should attempt to fix the issues and rerun the test. The report will indicate what inputs where used that failed to lead to correct behavior so that you can duplicate it yourself by running from the terminal.
Important
Once you are happy with your programming assignment you must “Mark as Complete” in order to stop the clock and avoid any late penalties. The only way to submit an assignment on time is to mark it as complete before the deadline.
Very Important: It is possible to re-open your assignment for resubmission if you decide to keep working after you have marked it as complete. However, if you do this after the due date you will incur penalties as specified in the syllabus.
Click next to begin…
Next

---

<!-- page 1 -->
Current layout: 1 Panel with tree
2. Understanding Grading and Tests
Grading and Tests
Before describing your assignment, let us provide a few reminders.
Try to follow the guidelines on this style guide page as you write your code.
Your grade is based on the correctness as determined by mostly automated tests. These tests compare the output your program produces to expected output using a tool called: diff. It essentially does a character by character comparison of your output to the expected. That means that if you leave out a comma or capitalize a word you were not supposed to, our tests may fail and your score will be deducted. In each homework, we will be very clear as to the format of the output you should produce. But there should be no guess work, because recall that a rudimentary set of tests are run when you click Submit. Please review the output of the Submission Report to see if your program matched our expected outputs. If there are differences, they will be reported. For certain tests the differences will be highlighted in various colors. In others, we may use the diff tool that comes with Linux. It will produce output you can use to try to find the issue and resolve it. Let’s take a quick tour of the diff tool output.
Suppose we have two files:
file1.txt (Imagine this is the text your program outputs)
I like the following on my sandwich
ham
cheese
mustard
mayo

Thanks!


file2.txt (And imagine this is the desired solution output)
I like the following on my sandwich
ham,
cheese
and mayo

Thanks!

If we ran the diff tool on file1.txt and file2.txt it would compare them and list the line numbers where a difference exists and they kind of change that is required to make them equivalent. Essentially, diff provides instructions for how to change the first file to match the second file. The output of diffing the two files above is shown below:
2c2
< ham
---
> ham,
4,5c4
< mustard
< mayo
---
> and mayo
8d6
<

Notice it only shows lines that differ. Things that are the same like the first line or the line with cheese are left out to focus on what is different. diff will show sections of text from each file. A line starting with < is from the first file (file1.txt) while lines starting with > are from the second file (file2.txt). Before showing the differences a description like 2c2 will be listed. The numbers are the line numbers in the first and second file, and the letter is a code where c means changed, d means deleted, and a means added and describes what needs to be done to make the first file match the second.
Let’s understand the output:
2c2
< ham
---
> ham,

This section indicates ham on line 2 of the first file would need to be changed to ham, to match line 2 of the second file.
4,5c4
< mustard
< mayo
---
> and mayo

This section indicates line 4 and 5 from the first file should be changed to just and mayo on line 4 to match the second file.
Finally,
---
> and mayo
8d6
<

This section indicates, that the blank line on line 8 of the first file should be deleted to match line 6 in the second file. This is a common mistake in CS 102 where students often add an extra newline (endl) character or miss a newline. So take care to look carefully at the diff output.
A nice tutorial for understanding diff output can be found at this webpage.
So please review the submission report and be sure you understand what the report is telling you. It will save you time and improve your scores. Good luck!
PreviousNext

---

<!-- page 2 -->
Current layout: 3 Panels with treePanel 0: opened file inches.cppPanel 1: terminal command:
3. Inches
Part 1 - Inches Conversion
Write a program to converts a user-given number of inches to the equivalent total (i.e. sum) of yards, feet, and inches.
Use these conversions:
1 yard = 3 ft
1 ft = 12 inches
The user should be prompted to enter a number of inches (as an integer). You should then output the yards, feet, and inches which are all integers. These are not separate conversions but the sum of the yard, feet, and inches should match the original input: For example, if the user enters 50 inches, you should output:
Yards = 1
Feet = 1
Inches = 2

because 50 = 36 (1 yard) + 12 (1 foot) + 2 (2 inches).
If the user enters 91 inches, you should output:
Yards = 2
Feet = 1
Inches = 7

because 91 = 72 (2 yard) + 12 (1 foot) + 7 (7 inches).
Please post any questions about using Codio on EdStem.
Writing Your Code Using Codio
You should see a file to the left titled inches.cpp. You should see some comments in the editor. Enter your name and email in the indicated lines. From there you can read the other comments and then either delete them or simply leave them and start your program code beneath the comments.
Write your program (it will save automatically after a second or two of inactivity). When your ready to test it, simply click the button below and review the output.
First, look for any compile errors. Note the line numbers and then attempt to fix your code and rerun the test.
If the program compiles, then you will see the output of several test runs with varying input values and outputs produced by your program. Any difference in your output vs. the expected output will be displayed so that you can think through your code and determine why it is not producing the expected results. It may be due to a simple formatting issue with your output (spacing, etc.) or it may be due to a more significant logic error in your code. Remember, debugging is just as much of a skill as writing code. So use this opportunity to systematically determine what the computer is doing. This can often be achieved by adding cout command of intermediate variables or expressions to see if those values are correct. Once you update your code, rerun the test.
Once the tests all pass, you can move on to the next part or Mark as Complete the assignment if this was the last part.
Inches Test Suite 1
Check It!
LAST RUN on 9/10/2026, 11:05:23 PM
Check 1 passed
Check 2 passed
Check 3 passed
Inches Test Suite 2
Check It!
LAST RUN on 9/10/2026, 11:05:26 PM
Check 1 passed
Check 2 passed
PreviousNext

---

<!-- page 3 -->
Current layout: 3 Panels with treePanel 0: opened file payment.cppPanel 1: terminal command:
4. LoanPayment
Part 2 - Loan Payment
Write a program to compute the monthly Loan Payment Amount which is given by:
𝑃
𝑎
𝑦
𝑚
𝑒
𝑛
𝑡
=
(
𝑟
∗
𝐿
𝑜
𝑎
𝑛
𝐴
𝑚
𝑜
𝑢
𝑛
𝑡
1
−
(
1
+
𝑟
)
−
𝑛
)
where LoanAmount is the initial loan amount in integer dollars, r is the annual interest rate expressed as percentage (e.g. 3.25% should be entered as 3.25 and n is the number of payments.
However, the user will NOT enter the number of payments but the number of years for the life of the loan. Since you need to output the monthly payment, you should convert the number of years that the user entered to the number of monthly payments. You will also need to make the rate entered (e.g. 3.25) into an appropriate decimal (e.g. 0.0325) and then scale it to the rate per month (i.e. a 6% annual rate is a 0.5% monthly rate).
The user will type in: LoanAmount AnnualRate Years in that order. Receive the input, compute the correct monthly payment, and output it to the screen (on a line all by itself, without other text.)
You must follow the formatting instructions given in the skeleton code comments.
ALSO, you must output the amount accurate to exactly 2 decimal places.
Payment Test Suite
Check It!
LAST RUN on 9/10/2026, 11:08:29 PM
Check 1 passed
Check 2 passed
Check 3 passed
Check 4 passed
Follow the same testing process described from the previous part.
Mark your assignment complete
You MUST mark your assignment complete or else you will not get credit!! You can always unmark it and update your work before the deadline, but then must re-mark it complete.
Mark as UncompletedPreviousBack to dashboard