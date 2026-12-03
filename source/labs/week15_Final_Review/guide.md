# Week 15 - Final Review (Codio guide)

<!-- guide page 1 -->
1. Week 15 - Final Review
Final Review
Welcome to the last lab! We will be reviewing final material today with some concepts and practice problems.
Topics
The final will primarily cover the following units:
Unit 3 - Nested Loops
Unit 4 - Functions
1. Nested Loops
Recall that we can nest loops inside other loops, where the inner loop will run in its entirety for each iteration of the outer loop:
while (condition1) {
     // do something here
     while (condition2) {
        // do something in here
     }
     // do something here
}

These loops can be very helpful for multidimensional processing, like
When you nest loops it�s important to keep in mind what the body of each loop represents. If an outer loop represents one match of tic-tac-toe, the inner loop might represent one player�s turn inside that match.
One other concept about loops to remember is the use of continue and break. The continue command will stop the current loop iteration and jump back to the top of the loop to start the next iteration. The break command will stop execution of the current loop (so if the break is in the inner loop it will jump out to the outer loop).
2. Functions
When programs begin to get longer and more complicated it is important to consider strategies for writing code that makes it easier to write and debug. The most effective tool for us is functional decomposition which we can use to take repetitive segments of code and condense it into smaller more manageable functions that we can call.
An example of how using functions might be very helpful is in testing different complicated sorting algorithms:
void bubbleSort(int arr[], int size);
void mergeSort(int arr[], int left, int right);
void quickSort(int arr[], int low, int high);

int main() {
     int a[5] = {5, 3, 2, 4, 1};
     int b[5] = {5, 3, 2, 4, 1};
     int c[5] = {5, 3, 2, 4, 1};

     bubbleSort(a, 5);
     mergeSort(b, 0, 4);
     quickSort(c, 0, 4);

     // do something with a, b, C

}

void bubbleSort(int arr[], int size) {
  // ...
}
void mergeSort(int arr[], int left, int right) {
  // ...
}
void quickSort(int arr[], int low, int high) {
  // ...
}


It�s helpful to have the functions separated out in the main body so that it keeps the main() body readable. Abstracting code away to separate functions allows us to more easily read, debug, and add onto our code�s functionality.
Recall that in C/C++ a function has:
A name
Zero or more input parameters
0 or 1 return values
The signature/prototype of a function specifies these aspects so we know how to call it, as in int cosine(double degree);
Recall that you can call a function anywhere in your code, just remember to save the return value (if there is one). You can even call them inside other functions, as in the following:
#include <cmath>
using namespace std;

int main(){
   pow(sqrt(4), 2); // the result of sqrt(4) is passed into pow() but the result is not saved
   int res = pow(4,2); 
   return 0;
}

Exercises
Work through the following questions and exercises with your instructor(s).

---

<!-- guide page 2 -->
2. Questions
Array 1

If a char array (e.g., char x[]) gets passed into a function (e.g., void f1(char input[]) ), then any modifications to array x made in f1 will be seen in after the function returns (e.g., back in main())

T

F

Check It! (1 left)


Loops 1

The following nested loop results in an infinite loop:

for (int i = 0; i < 5; i++){
  for (i = 5; i > 0; i--) {
    cout << i << endl;
  }
}


T

F

Check It! (1 left)


Conditions

Assuming x is an integer, which of the following value(s) of x will cause the if statement to evaluate to true:
if (!x && (x < 5 || x > 1) )

x can be 0

x can be any of 2, 3, or 4.

x can be anything negative or 2, 3, or 4.

Check It! (1 left)


break

How many total times will hello be printed? Or will it be printed an infinite number of times?

for (int i = 0; i < 5; i++){
  while (true){
    cout << "hello" << endl;
    break;
  }
}


1

5

10

Infinite number of times

Check It! (1 left)


functions1

Assume you have the following two functions: int f1(int x) and int f2(int x). Which of the following lines of code are valid code and would compile?

f1(f2(3));

f2(f1(3) + f2(3));

f1(f1(f1(f1(�3.25�))));

f1(f2(3), f2(3));

Check It! (1 left)
PreviousNext

---

<!-- guide page 3 -->
3. Exercise 1
Unique numbers in two arrays
You are given two arrays int x[5] and int y[5] that will be given a set of numbers at the start. Your goal is to write a function unique(int x[], int y[]) which you will call in your main function. You will print �Unique� if all the numbers in either array do NOT occur in the other array. If a number appears in both arrays, print out the value on the next line. You can assume all integers in a single array are unique.
Example input
0 2 3 4 5
1 3 7 8 9
Example output
Not unique
3
Example input
1 2 3 4 5
3 4 5 8 9
Example output
Not unique
3 4 5
Example input
0 -1 2 3 4
-2 -3 -4 -5 -6
Example output
Unique
dupes
Check It!
PreviousNext

---

<!-- guide page 4 -->
4. Exercise 2
Calling Functions
This exercise challenges you to understand the code of functions that process C-strings and C++ strings, and then determine how you can sequence some calls to the functions to achieve a certain task.
Assume the user inputs a string that is stored in a character array. The end goal of your program is to use the given functions to remove up to two occurrences of '!' at the end of the string as well as all capital (A-Z) letters from the entire string and then return the resulting string.
Review of Relevant Concepts
C-strings are just char arrays that end with a null character (i.e. \0 ASCII = 0 decimal).
C-strings don�t have the convenience of a .size() or .length() function, nor any other built-in functions. One would need to use a loop to count the characters until a null character is found to determine the length of the string.
On the other hand, C++ strings have those functions and capabilities, amongst others outlined in your lecture slides.
A C-string can be converted to a C++ string by simple assignment. For example, given char cstr[20] = "computer"; and string cppstr;, we can simply execute cppstr = cstr and now cppstr will contain the string "computer" and can be processed separately.
However, a C++ string cannot be assigned to a C-string (i.e. cstr = cppstr; would yield an error).
Arrays are passed-by-reference which means any modifications by a function are performed on the original.
Single variables (which a single string is) are passed-by-value meaning a copy is passed and any changes are not visible to the calling function.
Your Task
Read each of the 5 functions after main() in charfunc.cpp. Understand what they do to the extent that you could give a simple 1-2 sentence high-level description of what it does (e.g. �Replaces all as with a new character provided as an argument.� or "Reverses the order of the letters in the strings".) Take time to trace on paper what the code would do with some simple potential arguments and see what the function produces.
Once you feel confident with your understanding of what the functions do, consider what sequence of calls could be made to the functions (and what arguments would need to be passed) to remove all the capital letters.
Test your code in the terminal and use appropriate debugging strategies as needed.
Then, call appropriate functions to remove up to 2 '!' characters from the end of the resulting string. You may NOT need all the functions, so don�t feel like you have to use ALL of them. Hint: You should add your code to remove the '!' before the code to remove the capital letters
charfunc
Check It!
Congratulate yourself! That was not an easy problem.
PreviousNext

---

<!-- guide page 5 -->
5. Exercise 3 - Unique Part 2
Unique Value Finder
This program identifies numbers that appear exactly once in an array and outputs them. If no numbers are unique, the program prints �No unique values.�
Problem Description
Input:
The first line contains an integer n, the number of elements in the array.
The second line contains n integers, the elements of the array.
Output:
Print the numbers that appear exactly once, separated by spaces.
If no numbers are unique, print �No unique values.�
Examples
Example 1:
Input:
6
4 5 6 4 5 7
Output:
6 7
Example 2:
Input:
4
1 1 2 2
Output:
No unique values
PreviousNext

---

<!-- guide page 6 -->
6. Sample Final Q&A
Open Q&A
Thanks for a great semester! If you have any feedback about lab or our lab staff, please use this Google form.
Mark as CompletedPreviousBack to dashboard