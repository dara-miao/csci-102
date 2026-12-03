<!-- page 0 -->
Current layout: 3 Panels with tree
1. HW6 - Intro
In this homework you will use nested loops to develop programs to draw out a 2D grid to the screen and another program to simulate allocating a shared resource to many requestors based on a priority scheme. In both programs you should find yourself utilizing nested loops.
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
Current layout: 3 Panels with treePanel 0: opened file grid.cppPanel 1: terminal command:
2. Grid
Grid
Description & Requirements
In this program, the user will enter two positive integers (i.e. 0 or more), m and n. Your job is to print a grid pattern to the screen that has m rows and n columns of cells. (See below for an example to help the following requirements make sense.) A cell is defined to be two spaces (i.e. " " ). These cells should be separated with vertical and horizontal borders. The vertical borders should be made with | characters while the horizontal borders should be made with a dash character (-). At the intersection of a vertical and horizontal border, the vertical border (|) should be printed and not the horizontal. A grid with 0 rows or columns should produce no output.
Please do not prompt the user with a cout as that will confuse our checker script.
Example 1
If the user entered:
6 6

Your program should output exactly the lines:
|--|--|--|--|--|--|
|  |  |  |  |  |  |
|--|--|--|--|--|--|
|  |  |  |  |  |  |
|--|--|--|--|--|--|
|  |  |  |  |  |  |
|--|--|--|--|--|--|
|  |  |  |  |  |  |
|--|--|--|--|--|--|
|  |  |  |  |  |  |
|--|--|--|--|--|--|
|  |  |  |  |  |  |
|--|--|--|--|--|--|

Example 2
If the user entered:
12 3

Your program should output exactly the lines:
|--|--|--|
|  |  |  |
|--|--|--|
|  |  |  |
|--|--|--|
|  |  |  |
|--|--|--|
|  |  |  |
|--|--|--|
|  |  |  |
|--|--|--|
|  |  |  |
|--|--|--|
|  |  |  |
|--|--|--|
|  |  |  |
|--|--|--|
|  |  |  |
|--|--|--|
|  |  |  |
|--|--|--|
|  |  |  |
|--|--|--|
|  |  |  |
|--|--|--|

Example 3
If the user entered:
1 0

Your program should output nothing.
Be sure to indent your code correctly and add comments describing major chunks of your code.
Idioms Used
Study and consider how to use some or all of the following idioms:
Map
Grid Basic Testcases
Check It!
LAST RUN on 10/30/2026, 10:14:48 PM
✅ Compilation success

***Running Test GridBasicTest1***
✅ Test passed!

***Running Test GridBasicTest2***
✅ Test passed!
Grid Advanced Testcases
Check It!
LAST RUN on 10/30/2026, 10:14:48 PM
✅ Compilation success

***Running Test GridAdvancedTest1***
✅ Test passed!

***Running Test GridAdvancedTest2***
✅ Test passed!

***Running Test GridAdvancedTest3***
✅ Test passed!
PreviousNext

---

<!-- page 2 -->
Current layout: 3 Panels with treePanel 0: opened file exams.cppPanel 1: terminal command:
3. Exam Scores
Exam Scores
Description & Requirements
In this program a teacher will enter the scores on an exam of n students (1 <= n <= 100) numbered 0 to n-1. The scores are guaranteed to be in the range 0 to 100.
Once entered, you should display:
a histogram of how many exam scores fell into each decade (0-9, 10-19, 20-29, …, 80-89, 90-99,100), AND
yes if the number of exams in each NON-EMPTY (non-zero count) decade were ALL unique, or no otherwise.
The instructor will start by entering the integer n, representing how many scores will be input immediately after, followed by the actual n scores.
Example Input/Output
So a sample input might look like:
4
85 91 55 82

To output the histogram (count of how many scores are in each decade range), only output lines for the decades that have at least 1 exam score in that range, and show the decades in ascending order. Also, for this example, you should output no since the 50s and 90s counts are NOT unique.
50s : 1
80s : 2
90s : 1
no

As another example, consider the input:
10
90 85 91 64 100 68 93 85 88 97

Your output should show the histogram and the word yes since the counts for 60s, 80s, 90s, and 100s ARE all unique values:
60s : 2
80s : 3
90s : 4
100s : 1
yes

Approach
Likely the easiest approach (and the one that illustrates the learning objectives we want you to gain) is to have an array with ONE entry per decade range (an entry for all the 0s, 10s, 20s, …, 100s) that tracks the count of how many times an exam score was in the corresponding range. As you read the input exam scores, add 1 to the appropriate array entry corresponding to that exam score range.
Once all the inputs have been read and the array storing how many exam scores fell into each decade range, then use additional code (i.e. likely nested loops) to determine if all counts are unique values.
Requirements
The input n will come first (and is guaranteed to be between 1 and 100) and then exam scores will be input consisting of nvalues in the range 0 to 100, with whitespace separating all input values.
You do not need to give a message or prompt to receive the n inputs, but may if you wish
You must use arrays to store your counts and may only declare LESS THAN 10 integer variables.
You must have a line of output with the word Histogram on a line by itself and then the histogram count in ascending order of decade ranges of the format: 0s : <count> or 10s : <count> … or 100s : <count>. So the general format is:
The starting value of the decade range (e.g. 0, 10, 20, …, 100)
Followed by "s : "
Followed by the count of how many exam scores were in that range.
The last line should have the word yes or no indicating if all the count were unique or not.
Be sure to indent your code correctly and add comments describing major chunks of your code.
Debugging
When your program doesn’t produce the desired results, use the Codio debugger (Debug Current File) to step through your code one line at a time. Or, at least, add cout statements to print out your counts array to ensure you have the right values.
Exams Basic
Check It!
LAST RUN on 10/30/2026, 10:15:25 PM
✅ Compilation success

***Running Test Exam Basic Test1***
✅ Test passed!

***Running Test Exam Basic Test2***
✅ Test passed!
Exams Advanced
Check It!
LAST RUN on 10/30/2026, 10:15:29 PM
✅ Compilation success

***Running Test Advanced Test1***
✅ Test passed!

***Running Test Advanced Test2***
✅ Test passed!

***Running Test Advanced Test3***
✅ Test passed!
Important:
Be sure to mark your assignment complete to get credit!. Failure to do so will lead to 0 points on the assignment.
PreviousNext

---

<!-- page 3 -->
Current layout: 3 Panels with treePanel 0: opened file pri.cppPanel 1: terminal command:
4. Priority - Ungraded Challenge
Priority - Ungraded (Optional)
This coding problem is NOT graded. You do NOT need to do it. It is a challenge problem for those interested in stretching their skillset. If you have finished the other problems, you can mark this assignment complete and skip this if you like.
Description & Requirements
This program models a system with n people (1 <= n <= 100) numbered 0 to n-1 and implements a priority mechanism to select one of the n people as they request a single shared resource (e.g. a teaching assistant, a waiter/waitress, a printer, etc.). These n people may request access to the shared resource which can only serve 1 person at a time, but since many people may request the resource at the same time, a priority scheme must be used to select the 1 person who will be granted access to use the resource. The priority scheme should grant access to the requestor who has not used the resource in the longest time (i.e. if you were just granted use of the resource, you should have the lowest priority at the next time step). Since no one has used the resource when the system starts, we will simply use an initial priority order of the people based on their ID such that person 0 has the highest priority initially (i.e. person 0 is deemed to have not used the resource in the longest time), then person 1, 2, 3 and so on.
Your task is to complete the program where each user inputs their desire to use the resource at each time unit (or round) with a Boolean input of 1 = Requesting or 0 = Not Requesting. For example, if n=4 a sample input for one time step (or round) might be:
0 1 0 1

Each entry is a Boolean where the first input (i.e. 0) corresponds to person 0 (not requesting in this case), the second input (i.e. 1) corresponds to person 1 (requesting in this case), etc. By repeatedly using cin to read a bool, you can scan these inputs.
Once the inputs for a given time unit have been received, the program should output which user is granted access to the resource based on all those who are requestingI (person 1 in this case) by outputting the message:
Person 1 selected.

The program should then repeat this process for a new round of inputs (with updated priority based on who just received access to the resource) until an input of all 0 requests is received (i.e. quit when no one requests the resource).
Example Input/Output
To start the user enters how many requesters will enter input each round by entering a single integer (in this case, 4).
4

Person 1 and 3 request:
0 1 0 1

Expected output (since initially we prioritize 0, then 1, …, then person n-1):
Person 1 selected.

In the next round person 1, 2, and 3 request:
0 1 1 1

Expected output (since person 1 was selected last time, they now have the lowest priority and thus 2 should be chosen):
Person 2 selected.

In the next round person 2 requests:
0 0 1 0

Expected output (since person 2 is the only one that is requesting, it is given access even though it has the lowest priority):
Person 2 selected.

In the next round all persons request:
1 1 1 1

Expected output (Person 0 has not requested and was initially higher in priority than person 3):
Person 0 selected.

Again, all persons request again:
1 1 1 1

Expected output (Person 3 has not been chosen, so it has the highest priority at this time):
Person 3 selected.

Finally, no one requests and thus we QUIT:
0 0 0 0

The entire program run (with input and output) should look like:
4
0 1 0 1
Person 1 selected.
0 1 1 1
Person 2 selected.
0 0 1 0
Person 2 selected.
1 1 1 1
Person 0 selected.
1 1 1 1
Person 3 selected.
0 0 0 0

Approach
The key issue in this program is to track the priority of requesters based on who was granted access to the resource in the past. Two approaches can be used for this.
Option 1: Keep an array where the values are user IDs and they are ordered from highest to lowest so that the ID at location 0 has the highest priority and the ID at location n-1 has the lowest priority (i.e. just received access to the resource on the previous round of requests). Thus, once the resource has been granted to a user, their ID is moved to the last entry of the array and all entries (indices) greater than the old location of the selected user’s are shifted up a spot. (This is a form of the rotation/shift idiom.)
For example, initially the priority array might look like:
Value: |  0  |  1  |  2  |  3  |

When person 1 and person 3 requested it is clear that the value 1 comes first in the array (scanning in order) and so should be granted the resource. After giving the resource to person 1, the priority array could be updated to now give person 1 the lowest priority:
Value: |  0  |  2  |  3  |  1  |

Thus, on the next request when person 1, 2, and 3 all request at the same time, person 2 would be granted the resource.
This approach is further illustrated in the following graphic.
Option 2: Keep an array where the index corresponds to a user ID and the value corresponds to that user’s current priority where the highest priority ID (location) will have the value of 0 (highest priority) and the lowest priority user will have a value of n-1. Thus, once the resource has been granted to a user, the value at the user’s index is set to n-1 and all users with a value greater than the selected user’s old priority are decremented by 1 (or some other alternate scheme you may deduce).
For example, initially the priority array might look like:
Index: |  0  |  1  |  2  |  3  |
--------------------------------
Value: |  0  |  1  |  2  |  3  |

When person 1 and person 3 requested we find the index with the smallest value AND a boolean request of 1 (in this case person 1). We can then update person 1 to have the lowest priority by changing entry 1 to have the highest value while decrementing others.
Index: |  0  |  1  |  2  |  3  |
--------------------------------
Value: |  0  |  3  |  1  |  2  |

Thus, on the next request when person 1, 2, and 3 all request at the same time, person 2 would be granted the resource since they have the lowest priority value of any requestor. At that time the array would be updated to contain:
Index: |  0  |  1  |  2  |  3  |
--------------------------------
Value: |  0  |  2  |  3  |  1  |

Note: Other approaches exist as well and any reasonable approach that works is acceptable.
Requirements
The input n will come first (and is guaranteed to be between 1 and 100) and then rounds of inputs consisting of n 1s or 0s, with whitespace separating all input values.
You do not need to give a message or prompt to receive the n Booleans each round, but you may.
Your output must be in the format Person x selected. where x is the integer ID (0-n-1) of the person chosen.
Your program must quit without any output when the user enters all 0 requests.
Be sure to indent your code correctly and add comments describing major chunks of your code.
Debugging
When your program doesn’t produce the desired results, use the Codio debugger (Debug Current File) to step through your code one line at a time. Or, at least, add cout statements to print out your priority array after each “round” of requests and ensure the priorities update as you expect.
Idioms Used
Study and consider how to use some or all of the following idioms:
Selection
Rotate/Swap
Priority Basic Testcases
Check It!
LAST RUN on 10/30/2026, 10:16:45 PM
✅ Compilation success

***Running Test priBasicTest1***
✅ Test passed!

***Running Test priBasicTest2***
✅ Test passed!
Priority Advanced Testcases
Check It!
LAST RUN on 10/30/2026, 10:16:46 PM
✅ Compilation success

***Running Test priOnePersonTest***
✅ Test passed!

***Running Test priAdvancedTest1***
✅ Test passed!

***Running Test priAdvanced2***
✅ Test passed!

***Running Test priNoRequestTest***
✅ Test passed!
Important:
Be sure to mark your assignment complete to get credit!. Failure to do so will lead to 0 points on the assignment.
Mark as UncompletedPreviousBack to dashboard