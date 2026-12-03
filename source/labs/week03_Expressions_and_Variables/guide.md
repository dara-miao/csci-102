# Week 3 - Expressions and Variables (Codio guide)

<!-- guide page 1 -->
1. Week 3 Lab - Expressions and Variables
Any Codio issues/questions?
Let your CP/TA know.
Homework Style Guide
As you work on HW2, remember that making your code readable by using good style (i.e. indentation of code, code comments, variable names, etc.) is a very important (and expected) skill when you enter the workplace. For this class please review and use the style guide for directions on indenting and commenting.
Also, remember that you can edit your code and run the automated tests as many times as you like until all the tests pass. If a test does not pass, carefully review the output messages to compare what your program is producing to what we expect. Then use your tracing skills to look over your code and determine why it is outputting the incorrect values.
Q&A on Material
cin, cout
Questions on variables, types, expressions.
+= / -= syntax
++ / -- operators
Implicit casting ( 3 / 2.0 yields 1.5)
Explicit casting ( int x = 3, y = 2, z; z = (double) x / y; )
Exercises
Walk through the following exercises with your instructor.

---

<!-- guide page 2 -->
2. Tracing - Part 1
Overview
Tracing a program means executing it in your mind and on paper as if you were the computer. Your goal is to walk through the sequence of operations the computer would perform and track the value of each variable as it is allocated, updated, and eventually is deallocated (at the end of the function/program).
Tracing is a helpful technique that we can use when we are:
writing our program and aren�t sure if our code is quite right. We can trace it in our head or on paper to determine if the computer will do what we expect/want.
trying to solve a bug in our code that we didn�t catch when writing the program. We�ll often get the wrong output than we expected. To determine why and find the issue, we can start tracing our program to understand WHY it gave a different output and correct the code at the point the actual execution behavior diverged from our expected results.
Exercise 1
Let�s start to building your tracing skills with the following example. There are no �bugs� but we simply want you to see if you can predict what the computer will do. Take a few minutes in teams of 2 to trace the code below and predict what the value of each variable a, b, and c will be after each update.
To trace a program, we strongly recommend making a table with a column for each variable.
a	b	c
?	?	?
?	?	?
?	?	?
trace-ex1.cpp:
#include <iostream>
using namespace std;

int main() 
{
    int a = 1, b = 3, c = 6;
    b += (c-a);
    c + 3;
    a++;
    c--;
    a -= (b % 5);
    c /= 2;
}

Use Print Statements
While hand-tracing is an important skill (one you will be required to use on exams), we can have the computer itself help us trace. By simply adding additional cout (print) statements, we can print out variable values at intermediate stages to help us see more of whta�s going on. These cout statements are not necessary from the programs functionality perspective, but we insert them just to make sure our code is performing what we want it to and to find mistakes early.
Verify the results you found by adding cout (print) statements to trace-ex1.cpp and running the program by clicking the �Compile and Run� button on the top row.
We have shown a few example cout statements below. Notice it is EXTREMELY HELPFUL to add some additional text to the cout so that as a human we can interpret and understand the output more easily.
#include <iostream>
using namespace std;

int main() 
{
    int a = 1, b = 3, c = 6;
    b += (c-a);
    cout << "b is: " << b << endl;

    c + 3;
    cout << c << endl;  // No helpful text to interpret the 
                        //  the number that will be printed
    // Better: cout << "After c+3, c is: " << c << endl;

    // Add more couts to verify the values of
    // a and c that you traced/computed manually
    a++;
    c--;
    a -= (b % 5);
    c /= 2;
}

PreviousNext

---

<!-- guide page 3 -->
3. Tracing - Part 2
Exercise 2
Attempt to trace the execution of this program (without running it) and predict what this program will output with the final 3 cout commands. Note: This program is intentionally a bit convoluted to force you to think carefully and (likely) use scratch paper or other means to track variable values.
Once you have your expected results, click �Compile and Run� and verify the results. If your expected results do NOT match the actual results, add more cout commands at earlier points in the program to see specific variables after they are updated. Rerun the program (using �Compile and Run�) to verify intermediate values. Repeat this process until you find where you made your tracing error.
If you made a mistake in tracing, you are in good company. We all make mistakes.
A good adage that I (Prof. Redekopp) like to use is: a good software developer isn�t necessarily someone who codes it right the first time, but someone who can confidently find their mistakes on their own (i.e. you are a good debugger) using tools like tracing, adding cout commands or others that we will teach you.
#include <iostream>
#include <cmath>
using namespace std;

int main()
{
    int games = 16;
    int tixMonday = 100;
    games++;
    int tixTuesday = tixMonday % 75;
    games++;
    
    int lateTuesday = games / 3 - 1;
    tixTuesday += lateTuesday;
    
    double priceMonday = 45.5;
    double priceTuesday =  80.0;
    
    double avgTixSold = tixMonday + tixTuesday / 2.0;
    
    cout << "Max revenue: " 
         << max(tixMonday * priceMonday, 
                tixTuesday * priceTuesday) 
         << endl;
    
    cout << "Floor average tickets sold: " 
         << floor(avgTixSold) << endl;
    
    cout << "Int average tickets sold: " 
         << (int) avgTixSold << endl;
    
    return 0;
}

PreviousNext

---

<!-- guide page 4 -->
4. Printing Decimals
When we want to print a double, cout will display it with some default precision (using some number of decimal places). To ensure we get the same results, we will often ask you to print it rounded to a specific number of decimal places.
To do that, we use the <iomanip> library (which requires that we include it):
#include <iomanip>

Then when we print out the double, we should first use the setprecision(n) (e.g. setprecision(2)) if we want to round to 2 decimal places) and fixed manipulators in our cout statement:
#include <iostream>
#include <iomanip>
using namespace std;
int main()
{
  double mypi = 3.14159;
  cout << "Before: " << mypi << endl;
  // These manipulators tell cout to print doubles
  // accurate to 2 decimal places
  cout << setprecision(2) << fixed; 
  cout << "After: " << mypi << endl;
  return 0;
}

You should be able to click �Compile and Run� from above to see this code in action.
Summary, before you print out a double, use setprecision() and fixed to tell cout to round to the desired places. You only need to do this once and it will use those settings for all subsequent doubles OR you want to change the precision (by using setprecision() and fixed again).
PreviousNext

---

<!-- guide page 5 -->
5. Coding Examples
Coding Examples
Ex. 1: APY
Write a program (in the provided apy.cpp file) to compute the Annual Percentage Yield which is given by:
&#119860;
&#119875;
&#119884;
=
(
1
+
&#119903;
&#119899;
)
&#119899;
&#8722;
1
where r is the interest rate expressed as a decimal (e.g. 3% should be entered as 0.03) and n is the number of times compounded. r and n should be read by input from the user.

APY Test Suite

Check It!
LAST RUN on 9/9/2026, 12:20:38 PM
Check 1 passed
Check 2 passed
Check 3 passed
Ex. 2: Root Solver
Given integer inputs a, b, and c, print out the
roots (r1 and r2) of
&#119886;
&#119909;
2
+
&#119887;
&#119909;
+
&#119888;
=
0
.
The roots are given by the formula
&#8722;
&#119887;
�
&#119887;
2
&#8722;
4
&#119886;
&#119888;
2
&#119886;
A starter solution is given in root-solver.cpp, but it is buggy! Fix it.
Note 1: The roots should be allowed to have decimal values.
Note 2: r1 should be the root resulting from the adding the discriminant and r2 should be the result from subtracting it.
Note 3: We won�t be able to detect imaginary roots until
next week when we have if statements.

Root-solver Test Suite

Check It!
Ex. 3: Computing Pi
You are invited to a math party. Because no math party is complete without pie, your classmates decided to bring various pies with different radii and slice them at differing increments.
Before anyone is allowed to eat the pie, they must calculate the area of the top of the pie slice they have received, given the angle (in integer degrees) and the radius (which may have decimals).
You decide to write a program to calculate the area of your pie slice so you can eat quickly! (Use the provided pi.cpp file)
The program should take in values from the user: degrees first, then radius second.
Use the degrees to determine the fraction of the pie you receive, and use the radius to determine the total size of the pie!

Pi Test Suite

Check It!
PreviousNext

---

<!-- guide page 6 -->
6. Open-Ended Help
Open-ended Help
Anyone with questions may stay after to get help. Please ask questions! Others may leave at this point.
Mark as CompletedPreviousBack to dashboard