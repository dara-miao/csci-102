# Week 4 - Conditionals (Codio guide)

<!-- guide page 1 -->
1. Week 4 Lab - Conditionals
Building C++ �Muscle� Memory (20 min)
In this lab we�ll give you some individual time to try to write a few programs from scratch using the concepts you�ve already learned as a form or review.
Each will be short but you will start from a �blank� slate.
Don�t copy and paste from other examples. But try to type and see what you can recall from memory.
With that said, uou can reference EdStem exercises we have done in past lectures, but try not to until you absolutely have to. Instead, try to use an Internet search for the specific keyword, function, etc. that you are unable to remember. As you find answers, type the appropriate answer (again, don�t copy/paste).
Follow the recommended times at the start of each exercise on the next page. Don�t go on to the next until you finish the previous. See you far you get. You can always come back on your own time to finish an exercise and practice more.
Q&A on Material (8 min)
if..else if..else (conditional) statements
Idioms Related to Conditional Statements
Take a look at the idioms related to if (conditional) statements:
Parallel-If (Look-Up Table)
Nested-If (Decision Tree)
Tracing with Conditionals (10 min)
Coding with Conditionals (10 min)

---

<!-- guide page 2 -->
2. C++ Muscle Memory Exercises
Exercise 1
Expected Time on an Exam: 6 min
Write a program to query the user for an integral number of months. Then output the equivalent number of years (that will likely contain a decimal) accurate to 3 decimal places. See the samples below and for the expected output format.
You may assume correct input (i.e. no negative values, no text, etc.). You do not need a prompt.
Sample input/output 1:
Input: 14
Output: 1.167 years
Sample input/output 2:
Input: 93
Output: 7.750 years
Months-to-Years
Check It!
Show diff
LAST RUN on 9/16/2026, 11:23:42 AM
Check 1 failed
Output:
Please enter a number of months: 14 months is 1 years.

Expected:
1.167 years

Check 2 failed
Output:
Please enter a number of months: 93 months is 7 years.

Expected:
7.750 years

Check 3 failed
Output:
Please enter a number of months: 1 months is 0 years.

Expected:
0.083 years

Exercise 2
Expected Time on an Exam: 6 min
Write a program to solve the proportion
&#119886;
&#119887;
=
&#119888;
&#119889;
for the missing value 
&#119889;
. The user should enter integers a, b, and c. Then you should output d. But to maintain the equivalent ratio, d may require decimals. Output d accurate to 1 decimal place.
You may assume correct input (i.e. no negative values, no text, etc.). You do not need a prompt. Follow the output format shown in the samples below.
Sample input/output 1:
Input: 4 10 1
Output: d = 2.5
Sample input/output 2:
Input: 20 6 12
Output: d = 3.6
Proportionality
Check It!
Exercise 3
Expected Time on an Exam: 8 min
Consider an object launched with velocity, 
&#119907;
, (in m/s) at an angle, 
&#120579;
 (a la the old �Angry Birds� game). The object will reach a height, 
&#8462;
 given by:
&#8462;
=
&#119907;
2
&#8901;
&#119904;
&#119894;
&#119899;
2
(
&#120579;
)
2
&#8901;
&#119892;
where 
&#119892;
 is the gravitational constant, which we will assume is 
9.8
. And note 
&#119904;
&#119894;
&#119899;
2
(
&#120579;
)
=
(
&#119904;
&#119894;
&#119899;
(
&#120579;
)
)
2
.
Write a program to receive 
&#119907;
 (as a double) and 
&#120579;
 (as a double) in units of degrees. Output the maximum height, 
&#8462;
. Output the height accurate to 2 decimal places and follow the output format shown in the samples below.
Sample input/output 1:
Input: 40 75.5
Output: h = 76.52
Sample input/output 2:
Input: 25.5 15.1
Output: h = 2.25
Launch-Height
Check It!
PreviousNext

---

<!-- guide page 3 -->
3. Tracing with Conditionals
Recall, that �tracing� refers to walking the execution of a program line-by-line and predicting how each line updates variables or what will be printed by cout statements.
Our recommended method of tracing is to create a table where you create:
A column for each variable used in the program, and
A row per line of code or per �update� to that variable.
Then walk the program in the order it executes each line and write the value of each variable as it is updated through an assign statement.
Trace the program below twice.
First trace it assuming the user inputs 3 on the keyboard. What will the final values of i and color be?
Then trace it again assuming the user inputs 9 on the keyboard. What will the final values of i and color be?
#include <iostream>
#include <cmath>
using namespace std;
int main() 
{
    int i;
    char color = 'r'; 
    cin >> i;

    if (i % 5 != 0) 
    {
        i++;
        color = 'b';
    }
    if (i % 5 == 0) 
    {
        i -= 2;
    } 

    else if (i % 4 == 0) 
    {
        i++;
        // Note: || means OR ... if either condition is true
        //  the code in the if statement will execute
        if ((color == 'r') || (i == 9)) 
        {
            color='c';
        }
    }
    else 
    {
        i += 5;
        color='g';
    }
    return 0;
}

PreviousNext

---

<!-- guide page 4 -->
4. Coding with Conditionals
Walk through these exercises and complete them as a group. Identify what idiom is most appropriate for each exercise.
Ex. 1: Menu
A restaurant servers burgers for $8 and salads for $7.
When the customer selects a burger they must choose if they would like cheese. If they do, cheddar costs an additional 25 cents while pepper jack is 50 cents.
When the customer selects a salad they must choose if they would like no dressing, ranch for 10 cents more, or honey mustard for 15 cents more.
Customers can buy a drink for $1.50
Use the question prompts already declared as strings to ask the user for responses and then calculate the total cost the customer owes.
#include <iostream>
using namespace std;

int main() {

   int burgerOrSalad, cheese, kindOfCheese, dressing, drink;
    
   string q1 = "Would you like a 1) burger or 2) a salad?";
   string q2 = "Would you like cheese? 0) No or 1) Yes";
   string q3 = "What kind of cheese 1) Cheddar or 2) Pepper jack?";
   string q4 = "What kind of dressing would you like 0) None, 1) Ranch, 2) Honey Mustard?";
   string q5 = "Would you like a drink? 0) No, 1) Yes";
   
   cout << q1 << endl;
   cin >> burgerOrSalad;
   
   double cost = 0;

   cout << "Total cost of selected meal is " << cost << endl;
   return 0;
}

menu-test

Menu Test Suite

Check It!
LAST RUN on 9/16/2026, 11:49:47 AM
Check 1 passed
Check 2 passed
Check 3 passed
Check 4 passed
Check 5 passed
Check 6 passed
PreviousNext

---

<!-- guide page 5 -->
5. Additional Coding Exercises
Ex. 2: Sales Tax
The following table summarizes the sales tax rate in several states:
State	Rate
CA	7.25%
HI	4.00%
FL	6.00%
TX	6.25%
Write a program to ask the user what state they live in and what the original purchase price was. Then output the total cost after sales tax is included.
If the user enters an invalid abbreviation, output nothing.
#include <iostream>
#include <iomanip>
using namespace std;

int main() {

   string state;
   double origCost;
   bool validState = true;
       
   cout << "Enter the state abbreviation and original cost." << endl;
   cin >> state >> origCost;
   
   double finalCost = 0;

   if(validState)
   {
       cout << "Final price is " << fixed << setprecision(2) << finalCost << endl;
   }
   return 0;
}

sales-tax-test

Sales Tax Suite

Check It!
Ex. 3: Guess the age
You meet 6 mathematicians at a bar and (because they are obviously charismatic and fun) become friends with them. You all decide to play a game of guessing each others age. Since mathematicians are eternally young people, it is impossible to tell their age from just looking at each other. However, you all write your ages on a piece of paper and put them in a hat and then reveal their values to find that the 6 other ages are in the set shown below (Note: You clearly have a multi-generational friend group) :
&#119878;
:
{
7
,
8
,
49
,
64
,
6
,
11
}
Your objective is - given one friend whose age you want to determine (we will choose one of the ages randomly), perform checks to narrow down and identify the correct age for your given friend. Being mathematicians you decide to limit your questions to the numeric properties of the ages.
This program is a bit contrived as we randomly choose an age and store it in a secret_age variable. While you could just print it out, do NOT. Pretend you can only perform mathematical operations on it to identify which value it is.
Write a program that performs that series of checks (using if-else statements) Also print how many if statements were executed (e.g �questions asked�) to determine the specific age.
To illustrate, if 
&#119878;
=
{
3
,
4
,
6
}
, the below code can determine the value of any input from S.
#include <iostream>
#include <cstdlib>
#include <ctime>
#include <cmath>
using namespace std;
// Ignore this but do not change it
int random_age();

int main()
{
  int secret_age;
  int guessed_age;
  int total_questions = 0;
  secret_age = random_age();

  // first check - is age an even number?
  total_questions++;
  if(secret_age%2 == 0){

    // second check - is age a perfect square?
    total_questions++;
    if( floor(sqrt(secret_age)) == sqrt(secret_age) ){
      guessed_age = 4;

    }else{
      guessed_age = 6;
    }

  }else{
    guessed_age = 3;
  }

  cout << "Secret age was: " << secret_age << endl;
  cout << "Guessed age was: " << guessed_age << " after " << total_questions << " questions" << endl;

  return 0;

}


You can try it out by compiling and running the guess-age-example.cpp file.
Now its your turn to write a program to determine the value of input from set = {7,8,49,64,6,11} using least possible checks.
Hint: You can use the following functions:
sqrt: to get the square root of input
log2: to check if input is a power of 2
floor: to get the smallest integer less than equal to input
Some of them are used in guess-age-example.cpp
Complete the code in guess-age.cpp. Test it yourself, choosing a value in your head and answering questions about that value to determine if your program correctly identifies the age you chose.
Use Compile and Run to test your program. Run it several times (since we choose random ages, you�ll need to run it a few times) to verify it is working.
PreviousNext

---

<!-- guide page 6 -->
6. Open-Ended Help
Open-ended Help
Anyone with questions may stay after to get help. Please ask questions! Others may leave at this point.
Mark as CompletedPreviousBack to dashboard