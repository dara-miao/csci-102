# Week 8 - Arrays (Codio guide)

<!-- guide page 1 -->
1. Week 8 - Arrays
Q&A on Material
Arrays: accessing, setting, declaration
Fixed-size arrays (limitations)
Overview of Material
This week we will cover exercises on arrays.
Exercises
Work through the following exercises with your instructor.

---

<!-- guide page 2 -->
2. Tracing Exercise
Trace through the following code and determine what will be printed
#include <iostream>
using namespace std;

int main()
{
  int data[8];

  int y = 1;
  data[0] = y;
  cout << data[0] << " ";
  for(int i=1; i < 8; i++){
    y += 2;
    data[i] = data[i-1] + y;
    cout << data[i] << " ";
  }
  cout << endl;

  int s = 0;
  for(int i=0; i < 5; i++){
    s += (data[i] + data[i+1])/2;
  }
  cout << s << endl;
  return 0;
}

Track the changes to the values of variables after each iteration.
Note down the values at the end of each iteration. You can frame your data in a tabular manner. For example first for loop would look something like this:
Iteration Number (i)	y	data[i]	data[i-1]
1	3	4	1
2	...	...	...
Guided TA Demo: The Codio Debugger
Many development environments (like Codio) include a debugger which allows you to step through your code line by line and see the value of variables at each point in time so that you can see exactly what the computer is doing and find where it does something you didn�t expect.
Debuggers are VERY useful and so we want to give a first look at the the Codio debugger this week and we will use it more in future weeks.
To start, open the .cpp file you want to debug. Then click on the Debug Current File button on the top row.
The debug control panel will pop up on the right after a few seconds. A red background will highlight where you are (what line you are on) in your code.
You can then use the �Next� button to step through your code one line at a time. Note: Though this program doesn�t have any cin statements, if you did click �Next� on a cin statement, the program would pause and you�d have to type in the input in the Console area in the lower right.
Click �Next� several times and watch the for loop execute. Notice the variable values in the debug panel change as you execute each line (the array is slowly filled in and i increments). By stepping through one line at a time you can see where you are at in your code and what the computer has evaluated for your variables.
You can quit the debugger at any time by clicking the red X or run the program at full speed using the green arrow. You can even set a �breakpoint� by clicking in the margine to the left of the line numbers to have the program stop on a particular line after you click the green arrow. (Your TA can give a short demo.)
Feel free to use the Codio debugger in future HW or portfolio assignments when you are unsure why your program isn�t working the way you expected it to.
PreviousNext

---

<!-- guide page 3 -->
3. Coding Excercise 1
Ex. 1: Time Spent on Netflix
After staying up until 3 AM, Jill thought she might be watching too much Netflix. So, from Sunday to Saturday, Jill kept track of how many minutes of Netflix she watched each day.
She stored these values into an array named minutes. For example, the value at index zero corresponds with how many minutes of Netflix Jill watched on Sunday (in the American system, Sunday is the first day of the week).
Jill wants to calculate and output the total number of minutes, the average number of minutes for the week (to two decimal places), and how many days she did not watch Netflix.
1.) Try to convert the input with 7 separate >> cin operations to instead use a loop.
2.) Use one or more loops (i.e. you can calculate all the necessary info in 1-pass through the numbers, or you can make 1-pass to calculate one value, and then use a second pass to calculate another), etc.
3.) Calculate your answers in your own variables and then update the cout statements as needed at the end.
For the average use 2-decimal digits in your display.
netflix-test-suite
Check It!
PreviousNext

---

<!-- guide page 4 -->
4. Coding Excercise 2
Ex. 2: Pair Sum
An important issue in C/C++ is that the size of an array SHOULD be declared as a CONSTANT/FIXED SIZE (i.e. some value know at compile time, and not at runtime from user input).
While better strategies will be taught in the next CS course, in this class our common approach will be too declare a FIXED SIZE array larger than would be needed, but then let the user input a value, n, for how many elements to use from that large, fixed size array. In doing so, we can still use a �variable� amount of the array but still declare it as fixed size.
In this program, we will have AT MOST 20 input values, so we�ll declare an array of that size. But the user may want to use LESS THAN 20 elements and so can input the size they want to use, which we�ll store in n.
Complete the program to read in n elements from the user, storing them in an array and then output the sum of the:
First and last
Second and second to last
Third and third to last
�
So if the user wantedt to input only 6 numbers, they would first type 6 followed by the 6 inputs of their choice:
6
9 8 4 5 6 2

Your program should, thus, output:
11
14
9
You may assume the size of the array is even.
Challenge: Part of the challenge of this assignment is to generate the index of the �pair� (i.e. last, second to last, etc.) We strongly encourage you to NOT use a second variable to count backwards, but to try to use an expression in terms of n and i to calculate what index the pair would be.
Notice, that if 
&#119899;
=
10
, the indexes of the values to sum would be:
arr[0] + arr[9]
arr[1] + arr[8]
...

Notice, that if 
&#119899;
=
6
, the indexes of the values to sum would be:
arr[0] + arr[5]
arr[1] + arr[4]
arr[2] + arr[3]

So, try to generalize the pattern since we�ll be using a loop counter, like i, to put the index of the �pair� in terms of n and i.
arr[i] + arr[__??__] 
// replace ?? with an expression using n and i

Hint: In high school, you learned how to find the general equation of a line using two sample points. Here, we�ve given you a few sample points for each value of n. Could you find the �slope� and �intercept� and use that to arrive at the expression?
sumpairs-test-suite
Check It!
Mark as CompletedPreviousBack to dashboard