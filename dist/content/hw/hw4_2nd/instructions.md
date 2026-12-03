<!-- page 0 -->
Current layout: 1 Panel with tree
1. Introduction
In this homework you will develop a program to determine to find the highest two and lowest two numbers in a set of inputs, and a second program to count consecutive input values that meet a given condition. Use of loops will be necessary and while or for may be more applicable in one problem than then other.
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
Current layout: 3 Panels with treePanel 0: opened file minmax.cppPanel 1: terminal command:
2. Program 1 - Min-Max
Minmax - Description & Requirements
In this program, the user will enter an integer, n, (you may assume n will be at least 4 or more) and then proceed to enter n more integers between 0 and 99, inclusive (and you may assume numbers outside this range will NOT be input). Your job is to find and track the minimum (smallest) 2 numbers and maximum (biggest) 2 numbers. After receiving all n integers you should output the smallest, 2nd smallest, 2nd biggest and biggest numbers (in that order) to the screen (1 per line).
As shown in the skeleton code, do not provide a prompt asking the user to enter n or the next integer. Just use cin to get the numbers (without a prompt).
You may NOT use arrays (since we haven’t fully covered them NOR are they even necessary).
You must output the results to the screen in the right order on the last 4 lines of output.
Example 1
If the user entered:
4
50 20 10 70

Your program should output 4 lines at the end of the program that reads:
10
20
50
70

Example 2
If the user entered:
10
0 99 90 10 8 92 96 4 2 98

Your program should output 4 lines at the end of the program that reads:
0
2
98
99

Idioms Used
Study and consider how to use some or all of the following idioms:
Selection
Shifting (Moving-Window)
Approach
To start, consider writing the program for just finding the min and 2nd min value and ignore the max portion of the program. If you can get the min part working, you can mimic that same approach to also get the max part working.
We can start by considering what variables we need. Clearly we need a 1st min and 2nd min and likely a variable for receiving input. Beyond that, it is not clear so we can wait until we code further and potentially discover the need for another variable. Note that because the computer processes 1 item at a time, these variables will store the 1st min and 2nd min thus far (i.e. the min and second min of the values seen up to this point in time). The idea is that we will replace their values as we encounter better input values.
With a little thought you will see that you can decompose the task into an initialization portion of the code and then the regular iterative/steady-state (loop) portion. Let’s focus on the iterative/looping part first. Unless there is some good reason, you should generally process 1 input value per loop iteration. So let’s assume we have initial values for min and 2nd min, and we get a new input value. What are the cases we should check regarding the relationship between the min, 2nd min, and new input value. In each case, how would we want to update our variables (consider the Shifting idiom linked above). You can consider writing code (or pseudocode) for these cases and actions.
To consider initialization, we can often take one of a few approaches:
Just use dummy values (not actual input data) as our initial values for our variables but these dummy values should guarantee their immediate replacement as soon as we get our first inputs.
Get a few of the first input values and use them to initialize your variables appropriately, then use the loop to get the rest of the input values.
Each of these approaches can work but may come with potential issues if you do not take care.
Minmax Basic Testcases
Check It!
LAST RUN on 10/3/2026, 8:17:19 PM
✅ Compilation success

***Running Test Basic1***
✅ Test passed!

***Running Test Basic2***
✅ Test passed!
Minmax Advanced Testcases
Check It!
LAST RUN on 10/3/2026, 8:17:21 PM
✅ Compilation success

***Running Test Advanced1***
✅ Test passed!

***Running Test Advanced2***
✅ Test passed!

***Running Test Zeros***
✅ Test passed!
PreviousNext

---

<!-- page 2 -->
Current layout: 3 Panels with treePanel 0: opened file diff1.cppPanel 1: terminal command:
3. Program 2 - Difference
Difference - Description & Requirements
In this program you should ask the user to repeatedly enter double values and count how many times 2 consecutive values differ by at most 1. Your program should quit when the user enters 0 (and should not consider it in your count). See the examples below to better understand the task. Before you exit, print the number of consecutive values that differed by at most 1 on the last line of output. You do not know how many numbers will be entered by the user so process only one number at a time and then iterate. You can output a prompt each time you want to ask the user to enter a number OR just do a cin without any prompt.
Example 1
If the user entered:
1
2.0
4.5
4.0
0

Your program should output a single line at the end of the program that reads:
There are 2 consecutive values that differ by one

This is the correct output because only 1 and 2.0 along with 4.5 and 4.0 differed by at most 1. 2.0 and 4.5 differed by more than 1 and recall that we don’t process the 0 that halts the program.
Example 2
If the user entered:
1
1.7
0.8
-0.1
-1
0

Your program should output 1 line at the end of the program that reads:
There are 4 consecutive values that differ by one

This is the correct output because only 1 and 1.7 differ by at most 1 as does 1.7 and 0.8, 0.8 and -0.1, and -0.1 and -1. We do not check whether 0 is within 1 of the previous number because 0 is the input that causes us to exit.
Example 3
If the user entered:
0

The correct output should just be:
There are 0 consecutive values that differ by one

Idioms Used
Study and consider how to use some or all of the following idioms:
Moving Window/Shift
Rule/Exception
Reduction
Selection
Other Tips
First determine what is the repetitive task that you need to do on each iteration (i.e. what will be in the body of the loop)
Consider what startup information and processing might be needed BEFORE you hit the steady-state (iterative) looping tasks. Before you start the looping process do you need 0 values? 1 value? 2 values?. All of this would be your "initialize step".
Then consider how many “new” values you need on each loop iteration (this would include the body of the loop and update statement). Carefully consider how the Moving Window Idiom could be useful
Try completing the statement, “I should keep performing this task until…” and then use that to write your loop.
At this point you should have all 4 parts (initialization, condition, body, update) of the loop.
Check It!
LAST RUN on 10/3/2026, 8:17:31 PM
Check 1 passed
Check 2 passed
Check 3 passed
Check 4 passed
Check 5 passed
Important:
Be sure to mark your assignment complete to get credit!. Failure to do so will lead to 0 points on the assignment.
Mark as UncompletedPreviousBack to dashboard