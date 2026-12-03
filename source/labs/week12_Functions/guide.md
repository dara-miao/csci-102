# Week 12 - Functions (Codio guide)

<!-- guide page 1 -->
1. Week 12 - Functions
Functions
In this lab we will practice using functions.
Functions in programming are very similar to functions in math. They take in an input and map it to an output in a predictable way. The functions you are used to seeing in math take in number(s) and return number(s) that are the result of a series of operations on their input. These functions can easily be translated into code. Consider the following example:
Example
If you want to compute the value y given a slope m and intercept b you might use the formula 
&#119910;
=
&#119898;
&#119909;
+
&#119887;
. Up until now we might have coded this as:
#include<iostream>

using namespace std;

int main(){
  int m, b, x;
  cout << "Input m, b, x" << endl;
  cin >> m >> b >> x;

  int y;
  y = m &#8727; x + b;
  cout << y << endl;

  return 0;
}

Recall that functions have four components:
a return type
a name
a list of parameters the function takes in
a body with a return statement
The same code, with a function defined that we can reuse could look like the following:
#include<iostream>

using namespace std;

int calcY(int slope, int intercept, int x){
  int y = slope * x + intercept;
  return y;
  // or just: return slope * x + intercept;
}

int main(){
  int m, b, x;
  cout << "Input m, b, x" << endl;
  cin >> m >> b >> x;

  int y;
  y = calcY(m, b, x);
  cout << y << endl;

  return 0;
}

Exercises
Work through the following exercises with your instructor.

---

<!-- guide page 2 -->
2. Tracing Exercise
Tracing function calls
Trace the code in bank_balance.cpp and its several function calls to determine what the value of balance will be at the end of main()? (format: two decimal places)

Bank Balance
�
�
Check It! (1 left)
PreviousNext

---

<!-- guide page 3 -->
3. Coding Exercise 1
Wakeup
Write a function that outputs a message indicating whether you need to wake up early or can sleep in based on the day of the week. Assume, the user passes the day of the week (1=Sunday, 2=Monday, 7=Saturday). Of course on M,W when you have CS 102 you wake up early. Other days you can sleep in.
Complete the function, outputting either Wake up early or Sleep in.
From main() you should pass the day of the week as an argument, and the function should then print out the correct message. Upon return to main(), the program can end (i.e. just return 0;).
Hint: think what the return type should be (what the function should send back to main()).
wakeup-test
Check It!
PreviousNext

---

<!-- guide page 4 -->
4. Coding Exercise 2
Dining Dash
You start a food delivery service. Your drivers can pick up 3 orders at a time and then delivers them in reverse order. Your goal is to write a program that will take in the orders of three separate customers. For each, you will first read in their name and then an integer from 1-5 representing their order. Once you have done this for all 3 customers, print out the name and the text description (not number) of their orderin REVERSE ORDER.
The correspondence of values, 1-5, to order/menu items is:
number for the following:
Hamburger
Hot Dog
Chili Cheese Fries
Veggie Wrap
Soda
You can assume that whoever uses your program will only input a single string for the customer�s name (e.g. Jane vs. Jane Doe), but you should verify that the order numbers are between 1-5 (before printing the orders in reverse) and exit the program if any input is negative.
Sample input might be:
Alice 2
Bob 1
Charlie 3

The corresponding output would then be:
Charlie Chili Cheese Fries
Bob Hamburger
Alice Hot Dog

Your task is to:
Introduce at least 2 functions to this code.
You MAY use arrays (i.e. a few arrays of size 3 would be recommended).
BUT as a challenge, you MAY NOT introduce loops. Because of that limitation, without functions, you�d probably just have to replicate your code 3 times (copy/paste code)�one per order/delivery. With functions, you could write the code once in a function and just call it 3 times.
As review, recall that we often introduce functions for 2 potential reasons:
1.) To factor out common (similar) code so that it need be written once and the repetitions can be replaced with calls to that code.
2.) To break long/large code sequences into smaller units. This often is accomplished by finding blocks (multiple lines) of code that perform a task and extracting it into its own function.
Work with your TAs as a large group (or in smaller groups per your TAs instructions) to refactor this code to use 2 functions. Look for repetitive code and how that can be extracted as a function using parameters to handle variations in each repetition, or look for blocks of code that perform a particular task and pull that code out as a separate function.
Do NOT try to pass the entire array to the function you create. Your function should take individual value arguments. For example, if you want to pass all the orders, write a function that takes 3 separate arguments. (We will learn how to pass arrays to functions soon.)
Once you have converted your code to use at least 2 functions, verify it behaves equivalently by running these tests.
Diner Dash
Check It!
PreviousNext

---

<!-- guide page 5 -->
5. Review Questions
What are the four components of a function definition?
Suppose you are given an implementation of the following function:
double radiansToDegrees(double radians);
In main() you have the following code:
int main() {
  double angle_rad, angle_deg;
  cin >> angle_rad;
  // line to use the given function to produce angle_deg

  cout << angle_deg << endl;
  return 0;
}

Which line of code can be used to produce angle_deg
radians

What is the appropriate line to call the given function to produce angle_deg?

angle_deg = radiansToDegrees(radians);

double radiansToDegress(angleRad);

angle_deg = radiansToDegrees(angle_rad);

angle_deg = radiansToDegrees(double angle_rad);

Check It! (1 left)
Suppose you wanted to call a function whose sole purpose was to print to the terminal. What return type would you give it?
Hint: Think about what information if any this function would need to send back to main.
return-type
�
�
Check It! (1 left)
Mark as CompletedPreviousBack to dashboard