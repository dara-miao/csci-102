<!-- page 0 -->
Current layout: 1 Panel with tree
1. Introduction
In this homework you will develop a program to help stores determine how many self-service kiosks might be useful by tracking statistics of their usage. This program will give you practice break code into functions and calling them, passing the correct parameters. This program will also deepen your ability to use arrays.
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
Current layout: 3 Panels with treePanel 0: opened file kiosk.cppPanel 1: terminal command:
2. Kiosks
Description
A large store has a long row of self-checkout kiosks. People often like to choose a kiosk that is far apart from the kiosks that are in use by other customers (especially after the pandemic). The store is also interested in some statistics. In particular, every time a customer arrives to checkout, the company would like to record the size of the largest contiguous sequence of free kiosks and then average those values over a period of time (i.e. on average, when a customer arrives, what is the size of the largest free sequence of kiosks that they have to choose from). The store also wants to measure how long customers spend at their kiosk before they leave. You will write a program to track these statistics.
The program will simulate the operations in a store with n kiosks, numbered 0 to n-1, (max 50…which you may assume will not be violated) and should process 4 kinds of commands:
a location : Add (Arrival of) a customer at the location-th kiosk (i.e. the customer arrives at the kiosk to begin checkout)
Example: a 3 => arrival of a customer who chose kiosk 3
r location : Remove the customer at the location-th kiosk (i.e. the customer finishes and leaves)
Example: r 3 => removal of a customer who was at kiosk 3
t: Advance time by 1 “tick”. We will not use “real” (wall-clock) time but instead simulate time by manually advancing it 1 tick at a time in between add/remove events. We will start the simulation at time, ticks = 1. Don’t worry about the units of time, just advance it whenever the user enters t. You will use the current time value to track when each customer arrives and is removed (leaves) to determine each customer’s net time spent at the kiosk. We will then find the maximum time any customer spent at a kiosk.
q: Quit the simulation. Alternatively, the simulation should also quit automatically (even without the q command being input) after the arrival of the 100th customer (since that is the max size of our customers array). Students often forget this requirement. Take care!
Data
Your implementation should use 2 arrays.
The first array (kiosks) should be used to model the kiosk and track which customer is at each kiosk or which are free.
The second array (customers) should have an entry for each customer to track when their arrival time and, once they leave, the net time they spent at the kiosk.
Example
Suppose the program uses the input immediately below. Continue reading for an explanation and images depicting how the program should handle each command.
8
a 1
a 5
t
t
r 1
t
a 6
t
r 6
t
q

Input: 8
The 1st input will always be an integer n to represent the number of kiosks labelled 0 to n-1 (i.e. 0 to 7 in this example since n=8. Thus, we have:
Status: ticks=1, num_cust = 0, avgMaxFreeRange = 0
             | K0 | K1 | K2 | K3 | K4 | K5 | K6 | K7 |
Kiosk Array: |    |    |    |    |    |    |    |    |
             <--------------8 free kiosks------------>

    num_cust -------V
                 |  0 |  1 |  2 |  3 |  4 |  5 |  6 |  7 |  8 |  9 | ...
Customers Array: |    |    |    |    |    |    |    |    |    |    | ...

Input: a 1
The first customer (i.e. C0) is added to kiosk 1. Since we want to determine the average value of the largest contiguous sequence of free kiosks when a customer arrives, we would record 8 as the largest sequence of free kiosks when C0 arrived. We update the kiosks array index 1 to store 0 (recording the fact that customer 0 is at kiosk 1). We update the customers array entry 0 (the location in the customer array serves as an ID for that customer) to record their start time. We’ll use negative values to indicate that the customer has arrived but not left (been removed). Once a customer leaves, we’ll compute the net time they spent at the kiosk and store that as a positive value. So negative values represent start times. Postive values represent net total time spent once the customer leaves. We then increment num_cust to 1 to track how many total customers have arrived.
Status: ticks=1, num_cust = 1, avgMaxFreeRange = 8
             | K0 | K1 | K2 | K3 | K4 | K5 | K6 | K7 |
Kiosk Array: |    |  0 |    |    |    |    |    |    |
                       <---------6 free kiosks------->

    num_cust ------------V
                 |  0 |  1 |  2 |  3 |  4 |  5 |  6 |  7 |  8 |  9 | ...
Customers Array: | -1 |    |    |    |    |    |    |    |    |    | ...

Input: a 5
Next a customer (C1) is added to kiosk 5 (still at t=1). We now record (add) 6 as the largest sequence of free kiosks when C1 arrived (bringing the total to 8+6=14) and update the customers array with the start time (ticks=1, stored as a negative number) of C1.
Status: ticks=1, num_cust = 2, avgMaxFreeRange = 14
             | K0 | K1 | K2 | K3 | K4 | K5 | K6 | K7 |
Kiosk Array: |    |  0 |    |    |    |  1 |    |    |
                        <3 free kiosks>

    num_cust -----------------V
                 |  0 |  1 |  2 |  3 |  4 |  5 |  6 |  7 |  8 |  9 | ...
Customers Array: | -1 | -1 |    |    |    |    |    |    |    |    | ...

Input: t
Status: ticks=2, num_cust = 2, avgMaxFreeRange = 14
Input: t
Status: ticks=3, num_cust = 2, avgMaxFreeRange = 14
Input: r 1
The customer at kiosk 1 (i.e. C0) now leaves, freeing that kiosk. Since ticks=3, we now compute the time the customer spent at the kiosk by taking the current time and subtracting the customer’s start time (flip the -1 back to +1 and compute: 3-1 = 2 time units spent at the kiosk). Notice num_cust doesn’t decrement…it only increases since we will keep track of all the customer time history until the end of the simulation and then find the maximum value.
Status: ticks=3, num_cust = 2, avgMaxFreeRange = 14
             | K0 | K1 | K2 | K3 | K4 | K5 | K6 | K7 |
Kiosk Array: |    |    |    |    |    |  1 |    |    |
             <------5 free kiosks----->

    num_cust -----------------V
                 |  0 |  1 |  2 |  3 |  4 |  5 |  6 |  7 |  8 |  9 | ...
Customers Array: |  2 | -1 |    |    |    |    |    |    |    |    | ...

Input: t
Status: ticks=4, num_cust = 2, avgMaxFreeRange = 14
Input: a 6
A customer (i.e. C2) arrives and chooses kiosk 6 (some people have no personal space!) still at t=4. We now add 5 (the largest sequence of free kiosks when C2 arrived) bringing the total to 14+5=19 , update num_cust, and update the customers array with the start time (stored as a negative number).
Status: ticks=4, num_cust = 3, avgMaxFreeRange = 19
             | K0 | K1 | K2 | K3 | K4 | K5 | K6 | K7 |
Kiosk Array: |    |    |    |    |    |  1 |  2 |    |
             <------5 free kiosks----->

    num_cust ----------------------V
                 |  0 |  1 |  2 |  3 |  4 |  5 |  6 |  7 |  8 |  9 | ...
Customers Array: |  2 | -1 | -4 |    |    |    |    |    |    |    | ...

Input: t
Status: ticks=5, num_cust = 3, avgMaxFreeRange = 19
Input: r 6
The customer at kiosk 6 (i.e. C2) now leaves, freeing that kiosk. Since ticks=5, we now compute the time the customer spent at the kiosk by taking the current time and subtracting the customer’s start time (flip the -4 back to +4 and compute: 5-4 = 1 time unit spent at the kiosk).
Status: ticks=5, num_cust = 3, avgMaxFreeRange = 19
             | K0 | K1 | K2 | K3 | K4 | K5 | K6 | K7 |
Kiosk Array: |    |    |    |    |    |  1 |    |    |
             <------5 free kiosks----->

    num_cust ----------------------V
                 |  0 |  1 |  2 |  3 |  4 |  5 |  6 |  7 |  8 |  9 | ...
Customers Array: |  2 | -1 |  1 |    |    |    |    |    |    |    | ...

Input: t
Status: ticks=6, num_cust = 3, avgMaxFreeRange = 19
Input: q
We now quit the simulation, but we first must compute the time at the kiosks for all customers who have not been removed (left yet). We can scan through the kiosk array and remove the customer at each non-empty kiosk. We can use the customer ID stored at that location in the kiosk array along with the current value of ticks to access the appropriate entry in the customers array and compute the correct end time. In this case, the computed time for customer C1 is 6-1 = 5 time units.
Status: ticks=6, num_cust = 3, avgMaxFreeRange = 19
             | K0 | K1 | K2 | K3 | K4 | K5 | K6 | K7 |
Kiosk Array: |    |    |    |    |    |  1 |    |    |
             <------5 free kiosks----->  |
                                         |
                         |---------------|
                         V
                 |  0 |  1 |  2 |  3 |  4 |  5 |  6 |  7 |  8 |  9 | ...
Customers Array: |  2 |  5 |  1 |    |    |    |    |    |    |    | ...

At this point we will print out our final statistics:
Max time: 5
Average Max Free Range: 6.33

By averaging the values above, we would say on average there is a sequence of 6.33 free kiosks when a customer arrives (i.e. 19/3 since there were 3 customers that arrived during the simulation).
We can scan through the customers array to find the maximum time a customer spent at a kiosk.
Requirements and Assumptions
The first input from the user will be the integer, n, representing the total number of kiosks in the checkout row. Assume 1 <= n <= 50
After the 100th arrival of a customer the program should quit automatically and not accept any more inputs (even other t or r commands)
If an a or r command is followed by a kiosk location that is NOT in the range: 0 to n-1 inclusive, then you must disregard the command (ignore it and simply continue without updating any statistics or data).
You may assume only commands that start with a, r, t, or q are entered. No other characters will be input for a command.
You must record the largest contiguous range of free kiosks BEFORE adding each customer (use the range of free kiosks before and NOT after you add the customer).
You MUST COMPLETE the specified functions and the rest of main.
You MAY NOT alter any of the given function implementations.
You MUST CALL each of the additional functions at least once from main. If our skeleton code in main already calls a function, then you obviously don’t need to call that function in the code you write unless it seems useful to you.
The comments for what each function should do (shown above their prototype in the skeleton code) serves as requirements and you must implement those functions to match any listed requirements or description of what the function should do.
Grading
You must pass all of the automated tests to receive credit for this assignment.
Kiosk Basic Testcases
Check It!
LAST RUN on 12/3/2026, 2:42:23 PM
✅ Compilation success
✅ Kiosk executable found

***Running Test basicTest1***
✅ Test passed!

***Running Test basicTest2***
✅ Test passed!
Kiosk Advanced Testcases
Check It!
LAST RUN on 12/3/2026, 2:42:25 PM
✅ Compilation success
✅ Kiosk executable found

***Running Test AvgFreeTest1***
✅ Test passed!

***Running Test AvgFreeTest2***
✅ Test passed!

***Running Test TimeTest1***
✅ Test passed!

***Running Test maxCustText***
✅ Test passed!
Mark your program complete
Important:
Be sure to mark your assignment complete to get credit!. Failure to do so will lead to 0 points on the assignment.
Mark as UncompletedPreviousBack to dashboard