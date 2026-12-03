<!-- page 0 -->
Current layout: 1 Panel with tree
1. Introduction
In this portfolio assignment you will develop a program of your own creation that utilizes nested loops and either arrays or strings.
Portfolio Academic Integrity
Please review the policies in the syllabus about allowed use of external resources (generative AI tools or plugins, collaboration and help from other students, etc.)
For Portfolio, use of external resources is allowed, but discouraged for parts that you could write yourself. You must clearly indicate what parts of code YOU wrote vs. what code was AI generated or taken from other sources and what those sources are. For AI gen code, specify the prompt you used to generate that section of code. For this assignment, feel free to use AI if you need certain features we have not learned (like reading CSV data from a file, etc.). But do push yourself to do as much as you can on your own.
You will do the best in this and future courses if you start early and struggle with the assignment, trying to do it on your own with only help from course staff. But you may follow the policies described in the syllabus about appropriate use of external resources if you are unable to finish on your own. However, you must complete the questions about what resources you used on subsequent guide pages before you Mark as Complete your assignment.
Submission
Since this program is your own creation, we will not be able to provide tests. You must ensure your program runs correctly by testing it using the “Compile and Run” button. Run it multiple times for various inputs and ensure the expected output is produced. A good strategy is to ensure you run the program with an input that will cause EACH branch of an if…else if…else statement to execute at least once, as well as force any loops you have to iterate a different number of times (to ensure it is generalized appropriately, even considering if it may execute 0 times and if that scenario causes issues). See more about the requirements on the next page.
Important
Once you are happy with your programming assignment you must “Mark as Complete” in order to stop the clock and avoid any late penalties. The only way to submit an assignment on time is to mark it as complete before the deadline.
Very Important: It is possible to re-open your assignment for resubmission if you decide to keep working after you have marked it as complete. However, if you do this after the due date you will incur penalties as specified in the syllabus.
Click next to begin…
Next

---

<!-- page 1 -->
Current layout: 3 Panels with treePanel 0: opened file months.cppPanel 1: terminal command:
2. Portfolio 2 Assignment
Program Goal
The goal of this assignment is to have you think about and then implement a program that utilizes:
nested loops and
arrays and/or strings.
It MUST also receive multiple input values of any appropriate type for your application.
This program can be ANYTHING you want to do that meets the above criteria.
We believe it might be fun and straightforward to implement some kind of turn-based game. Possible examples include:
Some kind of turn-based game (potentially tracking scores using an array)
Wordle-like word guessing game that reports exact letter matches and correct letters (but wrong location).
Some kind of simple card game using either an array of strings for the cards or integer values (0-51) that you use an array or arithmetic to convert to suit and value (watch out this might be more complex than you initially think).
Mastermind game - [see this explanation](https://en.wikipedia.org/wiki/Mastermind_(board_game)
Some kind of dice based game.
Data tracking system
Online store with “products” and “prices” that lets a user add or remove items from their cart.
A calendar app for a “day” that lets users schedule appointments ensuring no double booking or suggests good times to maximize open blocks in the schedule
Some other app that might be useful to the student club you participate in or to your family
In all these apps, feel free to make simplifications so you can at least get something working that still meets the criteria. Then you can add more funcitonality/complexity later.
Remember: The goal of the portfolio is to just spend time programming in a creative and enjoyable way. Don’t bite off more than you can chew.
Requirements
Your program will be graded on a CR/NC basis.
To receive any credit, your program must compile and run without crashing. Furthermore, you will earn credit when our staff looks at and runs your program after SUBMISSION. They will award points based on the following requirements.
(25%) Receive multiple input values of any appropriate type for your application. This will most likely be done in a loop.
(25%) Use nested loops somewhere.
(25%) Use a strings AND/OR an array.
(25%) Specify at least 2 test cases with corresponding input (exactly the values you want us to type in) that will exercise different aspects of your code as well as the output (or some key portion of the output) we should expect from your program that would indicate your program worked as expected. You MUST fill these in to the corresponding comment section at the top of the pf2.cpp source code file we provided. If you use randomness, indicate two different outcomes we should be able to reproduce given the random number generation. You MUST ensure that for EACH test case you defined your program does, in fact, produce the expected output for the given input that you listed when the program is run by clicking "Compile and Run".
Note: You may LOSE 10% if your code does NOT follow good style (indentation and some basic commenting). Also, recall, you must clearly indicate what parts of code YOU wrote vs. what code was AI generated or taken from other sources and what those sources are. For AI gen code, specify the prompt you used to generate that section of code.
Development Approach
Use the pf2.cpp skeleton file provided to the left.
Use good style (indentation, variable names, etc.)
Test your program by clicking "Compile and Run". Note: If you ever need to “kill” the application because you want to exit early or it appears stuck, simply type in Ctrl-c.
If your program doesn’t behave as you wish:
try to trace on paper or in your head how your code would behave for the given input.
if you still can’t solve the issue, add cout statements at intermediate points.
It is usually a GOOD strategy to place one cout at the start of each loop iteration (first line of a while or for loop, in each branch of each if…else if…else statement, or after any important computation (to print out the updated variable).
Run the program and compare the output to what you expected or desired to happen and see WHERE it diverged from that expectation.
Fill in the test cases to the comments area at the top to be eligible for a score of 100.
Please post any questions on our Q&A website.
Mark your program complete
Mark as UncompletedPreviousBack to dashboard