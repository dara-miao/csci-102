# Week 5 - Loops (Codio guide)

<!-- guide page 1 -->
1. Week 5 Lab - Loops
Today�s topic is tracing of while and for loops.
1. Check-in with your TA
2. Review
What are the 4 parts of a loop (discussed in class)
T/F: It possible that the body of a while loop does not execute even once.
while(<cond>){
 // body
}

T/F: In a for loop the update statement executes BEFORE the body (first recall what the update statement is and where it is written in the for loop).

---

<!-- guide page 2 -->
2. Tracing 1
Walk through these tracing exercises and complete them as a group (if time allows).
Remember to add cout statements to verify which code the program executes.
Tracing 1
Determine the output of trace1.cpp by tracing its execution manually. Keep a table of the values for x and y as each iteration executes to help determine when the loop will stop.
#include <iostream>
#include <string>
using namespace std;

int main()
{
  int x = 0;
  int y = 1;
  while (!((x % 5 == 0) && (y % 64 == 0)))
  {
    x++;
    y *= 2; 
  }
  cout << x << " " << y << endl;
  return 0;
}

Tracing 1

What values are printed by this program:

5 32

6 64

10 64

0 64

7 128

10 1024

Check It! (2 left)
PreviousNext

---

<!-- guide page 3 -->
3. Tracing 2
Tracing 2
Examine the following program which use a for loop and predict what will be printed for each of the input sequences printed below the code. To do so, track what p and m will be after each iteration of the for loop.
#include <iostream>
using namespace std;

int main() {
  int i, h, m = 0, p;
  cin >> h >> m;
  for( i=0; i < h-1; i++ ) {
    cin >> p;
    if(p > m){
      m = p;
    }
  }
  cout << m << endl;
}

Input Sequence 1:
4 3 1 5 2
The number output by the program for this input is
�
.
Check It! (3 left)
Input Sequence 2:
1 9

The number output by the program for this input is
�
.
Check It! (3 left)
Input Sequence 3:
3 2 3 8
The number output by the program for this input is
�
.
Check It! (3 left)
If you struggle finding the correct answer, add cout statements in the for loop after the cin to print p and in the if statement to print out the value of m after it is updated. Use the �Compile and Run� button on the top row to run the updated program and see the results.
Reflection Question
Having traced the code for these input sequences, describe at a high level the purpose of this task (e.g. �this code sums up all the inputs�) Tell your TA your answer.
PreviousNext

---

<!-- guide page 4 -->
4. Tracing 3
Tracing 3
To divide two integers in C++, we can write a/b.
Now suppose the / key was broken on your keyboard, we could compute the answer another way. We could count how many times we have to subtract b from a provided the result is still non-negative.
Below is a program that first asks the user (no prompt needed) for a and b and then computes the integer quotient and remainder of a/b without using /.
It outputs the quotient first and the remainder second. For example, given the input: 7 3 output is 2 1.
Examine trace2.cpp. You should run the program to compute the following division problems by inputting the appropriate values of a and b. However, we want to see the intermediate values of the variables which CHANGE in the while loop. So, you should add appropriate cout command(s) so that rather than tracing "in your head", the program will simply trace the variables by printing out their value at each iteration of the loop. As you run the program for each a,b input pair, first try to predict what you�d expect to see printed and then run the program to verify. If something prints that you did not expect, really try to go back and understand why.
a / b	Expected Quotient	Expected Remainder
13 / 4	3	1
5 / 6	0	5
18 / 6	3	0
#include <iostream>
using namespace std;

int main() {
  int a, b;
  cin >> a >> b;
  int quotient = 0;
  while (a >= 0) {
    a -= b;
    quotient++;
  }
  quotient -= 1;
  int remainder = a + b;
  cout << quotient << " " << remainder << endl;
}

Use the �Compile and Run� button on the top row to run the updated program and see the results. Show your TA the cout statements you added.
Reflection Question
Explain why we need the line quotient -= 1; to arrive at the correct answer?
Alter the code
Based on your understanding of why the quotient -= 1; statement exists, consider how you could you change the condition of the while loop so that you could delete the quotient -= 1; line altogether.
Make those changes to the code and then run the program to verify it gives appropriate results.
PreviousNext

---

<!-- guide page 5 -->
5. Writing 1
Writing loops
We will focus more on writing loops in lecture and next week�s lab, but let�s attempt to write a simple program using loops.
Consider plotting a simple, linear function of the form:
&#119891;
(
&#119909;
)
=
&#119910;
=
&#119898;
&#8727;
&#119909;
+
&#119887;
If the user provided 
&#119898;
 and 
&#119887;
 as input, we could plot several value of 
&#119909;
 and 
&#119910;
.
Since 
&#119909;
 is the independent variable, we can choose certain values of x and simply substitute in to calculate the correct value of y. Rather than a visual plot, this program will create a table.
Open plot.cpp. The current code receives the inputs m and b and shows the values of 
&#119910;
 for 
&#119909;
=
{
&#8722;
1
,
0
,
1
}
. You can see how repetitive the code already looks.
Suppose we wanted to plot the values of 
&#119910;
 for all integer values of 
&#119909;
 in the range 
{
&#8722;
5
&#8804;
&#119909;
&#8804;
+
5
}
. Can you create a while or for loop and alter the code given to perform that task. Your code must only perform the multiplication of m*x+b (or similar line of code) ONCE. In this way, we force you to use a loop to calculate each value of 
&#119910;
.
Consider the 4 parts of a loop:
The initialization statement
The condition
The body
The update statement
Or, maybe more explicitly:
How can you write a loop to generate the desired values of x
What code (computation and print statements) should be put into the loop body and execute many times vs. what code should be outside the loop and only execute once.
Finally, we use the setw I/O manipulator and give a brief explanation in the comments. Feel free to search or ask generative AI about this manipulator if you�d like to learn more.
Test your work:
plot
Check It!
PreviousNext

---

<!-- guide page 6 -->
6. Open-Ended Help
Open-ended Help
At this point we encourage you to ask questions and clear your doubts regarding the current homework assignment.
Anyone with questions may stay after to get help. Please ask questions! Others may leave at this point.
Mark as CompletedPreviousBack to dashboard