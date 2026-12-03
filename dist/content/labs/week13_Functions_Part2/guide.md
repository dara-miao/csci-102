# Week 13 - Functions (Part 2) (Codio guide)

<!-- guide page 1 -->
1. Week 13 - Functions (Part 2)
Functions
In this lab we will practice using functions in two ways:
1.) passing arrays into functions and modifying them via pass-by-reference
2.) Decomposing repetitive code into functions
Example
Consider the following main() function. First of all, can you trace the behavior for just the sum_a value and any changes made to the a array (a set of operations is applied to b and sum_b.). Since the code is very much the same for both a and b, it would be best to extract the duplicated code into functions. See how we do that below.
#include <iostream>
using namespace std;
int main(){
  int a[5] = {1,2,3,4,5};

  int sum_a = 0;
  for (int i = 0; i < 5; i++){
      sum_a += a[i];
      if(i != 0) {
        a[i-1] = a[i];
      }
  } 
  a[4] = sum_a;
  
  int b[5] = {5,4,3,2,1};
  int sum_b = 0;
  for (int i = 0; i < 5; i++){
      sum_b += b[i];
      if(i != 0) {
        b[i-1] = b[i];
      }
  } 
  b[4] = sum_b;

  if ((sum_a == 15) && (sum_b == 15) && 
      (a[0] == 2) && (b[0] == 4)) {
     cout <<"CORRECT" << endl;
  }

  return 0;
}

We can decompose the main function in a way to make the code easier to read and repeat. Recall that arrays are "passed-by-reference". We are passing a link to the original array. Any change made by the function is being applied to the real array back in the prior function (i.e. main())
#include <iostream>
using namespace std;
int summation(int data[], int len);

int main(){
  int a[5] = {1,2,3,4,5};

  int sum_a = summation(a, 5);
  
  int b[5] = {5,4,3,2,1};
  int sum_b = summation(b, 5);

  if ((sum_a == 15) && (sum_b == 15) && (a[0] == 2) && (b[0] == 4)) {
     cout <<"CORRECT" << endl;
  }

  return 0;
}

int summation(int data[], int len) {
  int sum = 0;
  for (int i = 0; i < 5; i++){
      sum += data[i];
      if(i != 0) {
        data[i-1] = data[i];
      }
  } 
  data[4] = sum;
  return sum;
}

We expect both versions of the code to execute and print out EQUAL to the screen. By breaking down the code into separate functions, we make it easier to read the main() function and understand what�s going on. Keep in mind that breaking code into functions also makes it easier to debug! Imagine you copy and pasted a part of code several times: if you have an error in the code you would have to fix it for each section, rather than once in the helper function you define.
Exercises
Work through the following exercises with your instructor.

---

<!-- guide page 2 -->
2. Tracing Exercise
Tracing function calls
Examine the code in tracing.cpp. Trace the execution by HAND to determine what is stored in x when printed out to screen?
Recall that arrays are "passed-by-reference". We are passing a link to the original array. Any change made by the function is being applied to the real array back in the prior function (i.e. main()).
BISC?
�
�
Check It! (3 left)
PreviousNext

---

<!-- guide page 3 -->
3. Coding Exercise 1
Split
Let the user type in a sequence of up to 100 integers, ending with (but not including in the data set) the value of 0. The user MUST enter an EVEN number of non-zero numbers (and you must check that this is the case).
Then split the input array into TWO arrays, by alternating the elements of the input array.
So if the input array has: 10 7 5 6 4 8
The two output arrays should be:
first array: 10 5 4
second array: 7 6 8
You must use a function to do your work. See the skeleton.
Work with your TAs as a large group (or in smaller groups per your TAs instructions) to refactor this code to use 2 functions.

split
Check It!
PreviousNext

---

<!-- guide page 4 -->
4. Coding Exercise 2
Max to Back
Let the user type in a postive integer, n (max 100) followed by that many (n) integers, storing them in an array.
Complete the function that finds and moves the maximum number in the array to the end of the array (moving the element that WAS at the end to the location where the maximum element used to occupy).
Then consider how MULTIPLE calls to this function by slightly varing one of the arguments might allow you to complete sort the array contents in ascending order.
So if the array contains: 10 7 12 6 4 8
Then calling your function once should lead to the array content: 10 7 8 6 4 12.
Consider how multiple calls could help you sort the data completely to arrive at the array contents:
4 6 7 8 10 12
max_to_end
Check It!
PreviousNext

---

<!-- guide page 5 -->
5. Q&A - Challenges
At this point you can ask any questions of your TA.
If you�d like more exercises, take a look at the following challenge (ungraded) exercises.
PreviousNext

---

<!-- guide page 6 -->
6. Challenge Exercise 1
College Admits
The college admission season is in full swing and students are being notified of their results.
Only the following students admission has been published:
Alice
Jill
Tommy
Marci
Bryan
First, receive 5 names and if they are not one of the 5, output:
Your application is still being processed and results are not yet available
You can assume that whoever uses your program will only input a single string for the customer�s name (e.g. Jane vs. Jane Doe).
Once you�ve processed the 5 input names, then printout the 5 acceptance letters for the 5 students listed above and indicate their assigned USC ID. For example, Alice�s letter should read:
Dear Alice,

Congratulations. We would like to inform you that you have been accepted.

Your ID number will be 11111111.

Sincerely,
USC



A current implementation is provided.
Remember, two good reasons to introduce functions are:
1.) To factor out common (similar) code so that it need be written once and the repetitions can be replaced with calls to that code.
2.) To break long/large code sequences into smaller units. This often is accomplished by finding blocks (multiple lines) of code that perform a task and extracting it into its own function.
Sadly, this program has a lot of redundancy as it outputs responses to appropriate students. Please refactor the code to use functions to avoid repetitive code.
In addition, you may NOT use loops to reduce redundancy; only functions!
Work with your TAs as a large group (or in smaller groups per your TAs instructions) to refactor this code to use 2 functions.

admits
Check It!
PreviousNext

---

<!-- guide page 7 -->
7. Challenge Exercise 2
Problem: Climate Analysis Tool
Challenge Problem: This problem is a bit longer and can be used as a challenge practice problem.
You are tasked with creating a tool to process and analyze temperature data collected in Celsius over a series of days. This tool will assist climate researchers in identifying trends and summarizing data for further study.
Program Specification
1. Input Temperatures
Continuously read in temperatures in Celsius, one at a time.
Input ends when the user enters a number below -273.15 �C, absolute zero.
The user will not enter more than 1000 temperatures.
2. Live Insights After Each Input
After each input, display:
the minimum temperature recorded so far.
the maximum temperature recorded so far.
the average temperature across all entries recorded so far.
3. Trend Analysis
Once all inputs are complete, perform the following in-place operation on the list of temperatures:
Reverse
Reverse the temperatures, so that the most recently entered temperatures appear at the start of the list.
Print the reversed list as �Reversed data.�
4. Weekly Summaries
Using the processed data (reversed), compute weekly summaries:
Group the data into blocks of 7 days, starting with the most recent temperatures.
For each block, calculate the average temperature.
If the last block has fewer than 7 temperatures, average all remaining values in that block.
Store the weekly summaries in an array, ordered from the most recent week to the oldest week.
Print this array as �Weekly Summaries.�
5. Use Functions
To improve code clarity and avoid repetition, implement the following tasks as separate functions:
Calculation of minimum, maximum, and average.
Removing duplicates.
Reversing the list.
Generating weekly summaries.
Example Run
Your I/O may look slightly different. You can choose the wording that you see fit, as there are not programmatic test cases.
Input:
Enter a temperature (in Celsius) or type -274 to finish:
15
20
18
15
10
5
15
-274

Output:
Live Insights After Each Input:
- Minimum so far: 15
- Maximum so far: 15
- Average so far: 15.0

- Minimum so far: 15
- Maximum so far: 20
- Average so far: 17.5
...
- Average so far: 14.0

Deduplicated Data (Duplicates Removed):
[15, 5, 10, 18, 20]

Reversed Data (Most Recent to Oldest):
[15, 5, 10, 15, 18, 20, 15]


Weekly Summaries:
[13.6]

PreviousNext

---

<!-- guide page 8 -->
8. Challenge Exercise 3
Operations
You are given three arrays x, y, and z. Arrays x and z (the arrays storing numbers) are fixed in their values, but your job will be to re-arrange and change the array y which contains the mathematical operations that the combine() function will perform on the corresponding numbers in the x and z arrays and then sum all the results to a single value, which it will return.
The values of the arrays are initialized as follows:
Index	0	1	2	3	4
X	1	2	3	4	5
Y	/	+	-	-	*
Z	5	3	4	2	1
If combine() were called at this point, the return value would be:
(1/5) + (2+3) + (3-4) + (4-2) + (5*1) = 11

Your goal is to produce the largest value possible. To help you achieve that results, you may make (multiple) calls to the functions below.
Your job is to call the functions (in any order you see fit):
void flipOperator(char y[], int y_ix); which will take the operator at position y_ix and flip it to its inverse (+ <=> - , * <=> /) [This code is complete].
void rotate1Left(char y[], int size); which will shift the char array of operators left one position. Unfortunately, this function needs to be written. The code should move all elements left one spot and the item that was at the beginning of the array should move to the end.
For this problem you must only use these functions and no array assignments (like a[0] = 1).
Add your code and test it, trying to produce the largest number possible. Enter that number in the blank below.
Maximum number

What is the largest number you can make from the arrays?

�
�
Check It! (1 left)
Challenge: Consider adding a third argument to the rotate1Left() function and renaming it rotateLeft() to allow it to rotate an arbitrary number of locations (rather than just 1 at a time). The number of spots to rotate left will be specified by the new 3rd argument. Once code, ensure it works by using it in the exercise you just finished.
Mark as CompletedPreviousBack to dashboard