# Week 10 - Nested Loops (Codio guide)

<!-- guide page 1 -->
1. Week 10 - Nested Loops
Overview of Material
This week we will practice using nested loops.
We�ve learned about while and for loops in previous weeks. for and while loops can be nested within other for and while loops.
Look through the below code samples to gain more familiarity with nested loops. Discuss what each code sample does.
Example 1
int secondCount = 0;
for (int hour = 0; hour < 24; hour ++) {
  for (int minute = 0; minute < 60; minute++) {
    for (int second = 0; second < 60; second++) {
      cout << hour << ":" << minute << ":" << second << endl;
    }
  }
}

Example 2
for (int i = 1; i <= 100; i++) {
  cout << "What is the square of " << i << "?" << endl;
  int answer;
  cin >> answer;
  while (answer != i*i) {
    cout << "Not quite! Try again:" << endl;
    cin >> answer;
  }
  cout << "Nice!" << endl;
}

Example 3
int height, width;
cin >> height >> width;
for (int i = 0; i < height; i++) {
  for (int j = 0; j < height-i; j++) {
    cout << 'X';
  }
  cout << endl;
}

Exercises
Work through the following exercises with your instructor.

---

<!-- guide page 2 -->
2. Tracing
Enter the output which the program would produce. Put the output on appropriate lines in the textbox based on the newlines that would print.
Tracing

What will the code in tracing.cpp will print?

(N.B. Include newlines where appropriate!)

Check It!
If you cannot get it correct, use the �Debug Current File� and the techniques described in the previous lab(s) to step through the code line by line and see the value of variables and what would print.
PreviousNext

---

<!-- guide page 3 -->
3. Greatest Common Divisor
Pseudocode Algorithm
Euclid�s algorithm for computing the greatest common divisor (GCD) of two integers: x and y can be expressed in pseudocode as:
gcd(x,y) =>
    while y &#8800; 0
       temp = y; 
       y := x mod y; 
       x := temp; 
    gcd = x;

Task
As you can see, a loop is needed to find the GCD of two numbers. But what if we wanted to find the GCD of multiple pairs of numbers (i.e. run the GCD algorithm multiple times). We�d need another loop.
Complete the code in gcd.cpp. The program should repeatedly read in two numbers at a time, compute their GCD, and output the GCD to the screen. Each GCD should be print on its own line. The program should stop when the two input numbers are 0.
For example, a sample execution might be:
14 6
2
50 35
5
24 15
3
0 0

GCD Test Cases
Check It!
PreviousNext

---

<!-- guide page 4 -->
4. Pattern Practice
Pattern Practice
A useful �computational-thinking� skill is to be able to express patterns and sequences as arithmetic relationships.
To that end, we will ask you to write a program to produce each of the patterns below.
To get the most out of this, we strongly encourage you to try to express each value you print out as an arithmetic expression in terms of the loop counters (inductive variables). There will be many ways to achieve each pattern, but we might encourage you to try to use loops that only increment or decrement 1 at a time (and likely start at 0 or 1 in most cases).
For example, if we asked you to print out:
0 5 10 15 20

You could just use:
for(int i=0; i <= 20; i+=5) {
  cout << i << " ";
}
cout << endl;

But, to really hone your ability to see patterns and express them, we�d encourage you just write a loop that goes 5 times starting at 0 and use an arithmetic expression to compute each desired output value as a function of i (the loop counter).
for(int i=0; i < 5; i++){
  cout << 5*i << " ";
}
cout << endl;

Pattern 0
Write a program that outputs the following sequence:
You MAY ONLY use loops whose inductive variable (i.e. loop counter) run 
0.
.9
 and must put the outputs in terms of that loop counter.
Consider: do you want to use nested loops or sequential loops.
1 3 5 7 9 11 13 15 17 19 
-1 3 7 11 15 19 23 27 31 35 

pattern0
Check It!
Pattern 1
Write a program that outputs the following sequence:
100 101 102 103 104 105 106 107 
200 201 202 203 204 205 206 207 
300 301 302 303 304 305 306 307 
400 401 402 403 404 405 406 407 
500 501 502 503 504 505 506 507 

pattern1
Check It!
Pattern 2
100 
200 198 
300 298 296 
400 398 396 394 
500 498 496 494 492 
600 598 596 594 592 590 
700 698 696 694 692 690 688 
800 798 796 794 792 790 788 786 
900 898 896 894 892 890 888 886 884 
1000 998 996 994 992 990 988 986 984 982 

pattern2
Check It!
Pattern 2
100 
200 198 
300 298 296 
400 398 396 394 
500 498 496 494 492 
600 598 596 594 592 590 
700 698 696 694 692 690 688 
800 798 796 794 792 790 788 786 
900 898 896 894 892 890 888 886 884 
1000 998 996 994 992 990 988 986 984 982 

pattern2
Check It!
Pattern 3
Now, we will read ONE integer input, n, (assume n > 0) from the keyboard and use that value to vary our output.
If the user enters 8 for n, you should output
0,0 0,1 0,2 0,3 0,4 0,5 0,6 0,7 
1,1 1,2 1,3 1,4 1,5 1,6 1,7 
2,2 2,3 2,4 2,5 2,6 2,7 
3,3 3,4 3,5 3,6 3,7 
4,4 4,5 4,6 4,7 
5,5 5,6 5,7 
6,6 6,7 
7,7 

If the user enters 4 for n, you should output
0,0 0,1 0,2 0,3 
1,1 1,2 1,3 
2,2 2,3 
3,3 

If the user enters 1 for n, you should output
0,0

pattern3
Check It!
Pattern 4
Again, we will read one integer input n from the keyboard and use it to vary our output.
If the input for n is 5, output:
0,5 
1,5 1,4 
2,5 2,4 2,3 
3,5 3,4 3,3 3,2 
4,5 4,4 4,3 4,2 4,1 

If the input for n is 3, output:
0,3 
1,3 1,2 
2,3 2,2 2,1 

pattern4
Check It!
If the input for n is 1, output:
0,1

PreviousNext

---

<!-- guide page 5 -->
5. Open-Ended Help
Open-ended Help
Anyone with questions may stay after to get help. Please ask questions! Others may leave at this point.
Mark as CompletedPreviousBack to dashboard