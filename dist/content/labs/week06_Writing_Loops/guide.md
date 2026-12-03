# Week 6 - Writing Loops (Codio guide)

<!-- guide page 1 -->
1. Week 6 Lab - Loop Coding
Sign in to lab!
Overview of Material
This week we will get more practice writing for loops and while loops.
For Loops
Structure
A for loop is composed of initialization, condition, update, and body steps. Here is the structure of a for loop:
for (initialization; condition; update) {
  // body
}

The for loop executes in the following order:
initialization
condition?
body (if condition is true)
update (if condition is true)
Example
cout << "Positive even numbers less than 100:" << endl;
for (int i = 2; i < 100; i += 2) {
  cout << i << endl;
}

While Loops
Structure
A while loop is composed of condition and body steps. Here is the structure of a while loop:
while (condition) {
  // body
}

The body of the while loop executes repeatedly until the condition is no longer true.
Example
cout << "What is 5 * 5?" << endl;
double answer;
cin >> answer;
while (answer != 25) {
  cout << "Not quite...try again:" << endl;
  cin >> answer;
}
cout << "Nice, 25 is correct!" << endl;

Exercises
Walk through the following exercises with your instructor.

---

<!-- guide page 2 -->
2. Exercise 1 - Roulette
Overview
In this activity, you are asked to modify the code in roulette.cpp.
Roulette is a casino game. A wheel spins around. A ball is dropped on the outside edge of the wheel. The ball drops eventually into one of the red or black pockets on the wheel.
Before dropping the ball, the player will bet that the ball will land on either red or black. If the player guesses correctly, the player earns the amount of their bet. If the player guesses incorrectly, the player loses the amount of their bet.
The current code only plays the game ONCE. Answer the next two questions, and then in the third problem you will modify the code to use a loop to repeat the game.
Too Small to Fail

Suppose a player has 50 dollars in the bank and wants to bet 500 dollars on red. Will the program in roulette.cpp allow the player to make this bet?

Yes

No

Check It! (1 left)
Too Small to Fail (cont.)

How much money will the player above have in their bank account after trying to make the above bet? Select all scenarios that are possible given the code in roulette.cpp.

$50 (the program will not allow the bet to go through)

$550 (if the player bets on the winning color)

$500 (if the player bets on the winning color)

$-450 (if the player bets on the losing color)

$0 (if the player bets on the losing color)

Check It! (1 left)
Double or Nothing

Modify the code in roulette.cpp so that the player plays roulette repeatedly until:

(1) the player does not have enough money to bet without risking running a negative balance or

(2) the player has doubled their money.

The player will bet the same amount each round. The player will randomly choose a color to bet on each round.

Check It!
PreviousNext

---

<!-- guide page 3 -->
3. Exercises 2 - Next Odd
Ex. 2: Next Odd
Write a program to allow the user to enter integers (except for 0) and for each integer entered, output the next larger ODD integer.
For example, if they enter 5 output 7 and if they enter -134 output -133. Each output value should be on a line by itself.
Stop and quit the program when the user enters 0 WITHOUT outputting anything for the number 0.
next-odd-test
Check It!
PreviousNext

---

<!-- guide page 4 -->
4. Exercises 3 - Sum-of-Bets
Ex. 3: Sum of Bets
You have recently purchased a large hat, and as such are going to bet on horse races.
However, the betting at this race is a bit odd. Each time you make a bet, it costs you more than the last one.
If your initial bet was 5, your second bet must be 10, then 15, etc.
If your initial bet was 2, your second bet must be 4, then 6, etc.
Write a program that outputs the sum of the first 
&#119899;
&#119906;
&#119898;
&#119861;
&#119890;
&#119905;
&#119904;
 multiples of a number 
&#119894;
&#119899;
&#119894;
&#119905;
&#119894;
&#119886;
&#119897;
&#119861;
&#119890;
&#119905;
, where 
&#119899;
&#119906;
&#119898;
&#119861;
&#119890;
&#119905;
&#119904;
 and 
&#119894;
&#119899;
&#119894;
&#119905;
&#119894;
&#119886;
&#119897;
&#119861;
&#119890;
&#119905;
 are integers taken in as user input.
For example, if the user enters 
3
 for 
&#119899;
&#119906;
&#119898;
&#119861;
&#119890;
&#119905;
&#119904;
 and 
5
 for 
&#119894;
&#119899;
&#119894;
&#119905;
&#119894;
&#119886;
&#119897;
&#119861;
&#119890;
&#119905;
, you would output 
30
 since: 
5
+
10
+
15
=
30
sum-of-bets
Check It!
PreviousNext

---

<!-- guide page 5 -->
5. Exercises 4 - Parabola
Ex. 4: Parabola
In this exercise, you will output the (x,y) points on a parabola. You will output these (x,y) points for a range along the x-axis.
First, allow the user to enter 3 coefficients: a, b, and c, for which the parabola which will be expressed as:

&#119891;
(
&#119909;
)
=
&#119886;
&#8727;
&#119909;
2
+
&#119887;
&#8727;
&#119909;
+
&#119888;
Then allow the user to enter a range of x-coordinates, specifying the start and end of the range.
Finally, find the the (x,y) coordinates on the parabola for all points in the range, from the start of the range increasing by increments of 
0.1
, up to but not including the end of the range.
Each line of output should show the current value of 
&#119909;
, a space, and then the value of 
&#119891;
(
&#119909;
)
 (e.g. 0.1 2.2).
Example:
Input:
3 1 2 3 3.5
The parabola corresponding to this input is
&#119891;
(
&#119909;
)
=
3
&#8727;
&#119909;
2
+
&#119909;
+
2
We want to find the (x,y) for all x-coordinates ranging from 3 to 3.5, increasing by 0.1 each not including 3.5. That is, we want to find (x, f(x)) for each 
&#119909;
=
3.0
,
3.1
,
3.2
,
3.3
,
3.4
.
Output:
3.00 32.00
3.10 33.93
3.20 35.92
3.30 37.97
3.40 40.08

parabola
Check It!
PreviousNext

---

<!-- guide page 6 -->
6. Challenge - Sum Digits
Challenge Exercise: Sum Digits
This problem may require some thought.
Given a non-negative number, print the sum of the individual digits (e.g. if they enter 123 output 6).
Keep in mind that there are a few ways to do this, but we suggest you consult your idioms for isolating digits which might also help you on a future homework.
sum-digits-test
Check It!
PreviousNext

---

<!-- guide page 7 -->
7. Open-Ended Help
Open-ended Help
Anyone with questions may stay after to get help. Please ask questions! Others may leave at this point.
Mark as CompletedPreviousBack to dashboard