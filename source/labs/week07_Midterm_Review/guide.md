# Week 7 - Midterm Review (Codio guide)

<!-- guide page 1 -->
1. Midterm Review
Attendance
Q & A
Any remaining questions on loops?
Midterm Policies & Info
Find all the information here.
Go over the details with our TA and ensure you know when and where the exam is and what to bring (really just a pencil or two and an eraser).

Do you know when and where the exam is? See the MT info page linked above!

Yes

No

Check It!
Exercises
Work through the following exercises with your instructor.

---

<!-- guide page 2 -->
2. Topics
Topics covered
Lec 1
Data Types
Lec 2
Algorithms
Constants
Lec 3-4
Expressions (understand various operations and operators such as % and /)
Output with cout
Input with cin
Variables and assignment
Statements
Libraries (eg. Math function calls)
I/O manipulators: setprecision, and fixed
Lec 5
Division and Modulo operators
Assignment operations (shift and rotations)
Lec 6-7
Conditional statements
Comparison operators
if, if�else, and if�else if�else statements
Logical operators (&&, ||, and !)
Lec 8-10
while loops
for loops
Tracing of loops
Writing basic while and for loops.
PreviousNext

---

<!-- guide page 3 -->
3. Exercises Pg1
Q1. What is the value of variable q after this code executes?
double x = 5.0;
double q = x;
q /= 2;

A. q = 2
B. q = 2.5
C. q = 2.0
D. q = 5.0
Q2. What is output to the screen by this program?
#include <iostream>
using namespace std;
int main() {
     char one = 'x', two = 'y';
     char three = '&', four = 'z';

    one = two; 
    two = one; 
    three = two; 

    one = '&'; 
    two = four;  
    three = '&'; 

    cout << one << " " << two << " " << three << " " << four << endl;
    return 0;
}

A. & z & z
B. & x & &
C. y & z z
D. y x & z
Q3. T/F: setprecision() and fixed only work for the next cout statement and reset after that.
Q4. What will the user see when they run the following program and input 150 at the cin?
int x = 1;
cin >> x;
if ( x % 2 == 0) {
  cout << "YES" << endl; 
} else {
  cout << "NO" <<endl; 
}

A. YES
B. NO
Q5. When the user runs any program that uses cin statements, which of the following inputs will produce the same results? For example, consider the following program:
while ( x != 0 ) {
  cin >> x;
}

Option A.
1
2
3
4
Option B. 1 2 3 4
Option C. 1,2,3,4
Option D. Both Option A & B
Option E. Option A & B & C
PreviousNext

---

<!-- guide page 4 -->
4. Exercises Pg2.
Q6. Is this valid syntax for a condition in an if statement?
int a = 1;
int b = 5;
if (abs(a - b)) {
  cout << "CSCI == COOL" << endl;
}

A. Yes, the compiler treats the result of the abs function as a boolean.
B. Yes, however the program will never print anything to screen.
C. No, it will not compile.
Q7. T/F: (double) 987 / 10 is valid syntax, i.e., you can cast a constant value like you can a variable.
Q8. Which of these will compile?
A. int x; cin << x;
B. int x; cin >> x;
C. cin >> x; int x;
D. int x = 0; cin >> x;
Q9. T/F: True or False: The loop below is an infinite loop (will run forever)?
for(int i = 1; i < 10; i += 2){
    cout << i << endl;
}

Q10. The output of the following snippet of code will be?
int x = 0, y = 1;
while (x || y) {
    x *= y;
    y *= x;
    cout << x << ", " << y << endl;
}

PreviousNext

---

<!-- guide page 5 -->
5. Exercises Pg3.
Q11. Which of the following returns false if z is set to 25?
A. z >= 0
B. z != 5
C. z > 25
D. z <= 100
Q12. What will be the output of the following code?
int a = 0;
int b = 1;
int c = 2;

b = c * c;
if(a < b && b == 4)
{
    c = 10;
    if(c - a > b + 4)
    {
        c = a;
    }
    else
    {
        c = b + a;
    }
    b = a - b + c;
}
else
{
    b += 9 + c;
}
a = c + 3;
if(a < b || b > 1)
{
    a += b + c;
}
cout << "a = " << a << "; b = " << b << "; c = " << c << ";" << endl;

A. a = 7; b = 0; c = 4;
B. a = 3; b = -4; c = 0;
C. a = -1; b = -4; c = 0;
D. a = 7; b = 4; c = 0;
Q13. Which of the following a correct condition to check if int x is one of -1, 0, or +1 (select all that apply)?
A: if(x >= -1 && x <= 1)
B: if(! (x < -1 || x > 1) )
C: if(abs(x) <= 1)
D: if( ! (sqrt(x) <= 1) )
Q14.: What is the output of the code below?
int main()
{
    int x = 5;
    double y = 6.0;
    cout << setprecision(1) << fixed;
    if (x/(int)y > 0) {
        y = y/x;
        cout << y << endl;
    }
    else {
        cout << x * y << endl;
        x = x * y;
    }
    cout << x - y / y << endl;
    return 0;
}

Q15. Based on the structure of the code and allowing any possible value of the variable a, what are all the actions that could execute?
if (a < 5) 
{       
    if(a >= 2)
    {
        // action 1
    }
    else if(a == 2)
        // action 2
    }
    // action 3
}
else if(a < 10)
{
    if(a <= 5)
    {
        // action 4
    }
    // action 5
}

A. 1, 2, 5
B. 1, 2, 3, 4
C. 1, 3, 5
D. None of the above
Q16: What will the following for loop output:
  for(int i=5; i <= 15; i++) {
    cout << i%10 << " " << i/5 << " " i%5 << endl;
  }

PreviousNext

---

<!-- guide page 6 -->
6. Exercises Pg4.
Coding Exercises
Q17.:
The volume of a sphere is:
&#119881;
=
4
3
&#120587;
&#119903;
3
In vol.cpp, write a program that receives an INTEGER value for the radius, r from the user and then outputs the volume on a line by itself. No prompt is needed.
Q18.:
In loop.cpp, write a program that first reads a single integer input, n from the user. Use that value to then read in a sequence of n more integers from the user. Output the sum of all the numbers smaller than 10.
For example, the user might provide this input:
6
10 5 25 -1 3 100

You should output:
7

Since the sum of all the numbers smaller than 10 is 7 (i.e. 5 + -1 + 3 = 7)
PreviousNext

---

<!-- guide page 7 -->
7. Answer Keys
A1: B. q = 2.5
A2: A. & z & z
A3: False
A4: A. YES
A5: D. Both A & B
A6: A. Yes, the compiler treats the result of the abs function as a boolean.
A7: True
A8: B,D
A9: False
A10: 0, 0
A11: C
A12: B. a = 3; b = -4; c = 0;
A13: A, B, C
A14:
30.0
29.0

A15: D. None of the above
A16:
5 1 0
6 1 1
7 1 2
8 1 3
9 1 4
0 2 0
1 2 1
2 2 2
3 2 3
4 2 4
5 3 0

Mark as CompletedPreviousBack to dashboard