# Portfolio 1 (legacy public writeup)

Source: https://bytes.usc.edu/cs102/assignments/pf1.html

### Program Goal

The goal of this assignment is to have you think about and then implement a program that utilizes `if` statements. While you may write any program that meets the requirements below, a notional approach to this assignment might have a user secretly choose an item or property of some items from a set of possible items. Your program would then ask questions and receive input that allows it to determine the chosen item or property by using `if` statements.

Examples might include:

- Some kind of **decision tree** to identify a certain class of animals, people, numbers, USC majors, musicians/bands, etc. from a limited set (consider or look-up the “Guess Who” children’s game or “Codewords” game)
- A “choose your own adventure” or “escape room” experience where the user’s selections determine what happens next. General properties of this type of program would:
  - Describe the choices
  - Get the user’s selection
  - Result in positive or negative consequences (possibly accruing a “score”)
  - Leads to the next decision (or ends at appropriate points)
- Simulating some kind of Pokemon battle
- Any other kind of experience you’d like to program that involves decisions that affect future questions/decisions/results.

## Requirements

Your program will be graded on a 3-item scale: `100`, `50`, `0` where `0` is your starting score and you must earn the remaining points by meeting the given requirements:

To receive at least a score of ==**50**==, your program must:

1. Ask multiple input questions of the user receiving input as integers, chars, doubles, or strings. You can ask them all at once or (most likely) one a time after processing the previous question.
2. Use at least one `if` statement that has **3 or more** (we’d prefer 4 or more but will settle for 3) branches (i.e. `if`..`else if`..`else` rather than just `if`..`else`). See example below:

```
  if(...)       // Branch 1
    { ... }
  else if (...) // Branch 2
    { ... }
  else if (...) // Branch 3
    { ... }
  else          // Branch 4
    { ... }
```

1. Have one occurrence of a nested `if` statement. We’ll accept 2 nested levels (i.e. an `if` inside another `if`/`else if`/`else`) but would prefer 3 levels, if possible (see example below).

```
  if(){
    if(){  // nested if   
        if(){  // nested nested if
          // these nested if's can be under
          // an else if or else, if desired
        }
    }
  }
```

1. Compile successfully when “Compile and Run” is clicked.
2. **[Suggested but optional]** Uses `&&` or `||` to create compound conditions (see slides for how these can be artificially introduced by converting `else if` statements to `||` in some cases or nested `if` statements to `&&`).

To receive a score of ==**100**==, your program must:

1. Meet **ALL** the requirements needed to achieve a score of **50** (listed above).
2. Specify at least 4 test cases with corresponding input that will exercise different `if` statements in your program and what output we should expect from your program. **You MUST fill these in to the corresponding comment section at the top of the `pf1.cpp` source code file we provided.**
3. Ensure that for **EACH** test case you defined your program does, in fact, produce the expected output for the given input that you listed when the program is run by clicking “Compile and Run”.

## Developing your code

1. Use the `pf1.cpp` skeleton file provided to the left.
2. Use good style (indentation, variable names, etc.)
3. Test your program by clicking “Compile and Run”. Note: If you ever need to “kill” the application because you want to exit early or it appears stuck, simply type in `Ctrl-c`.
4. If your program doesn’t behave as you wish, try to trace on paper or in your head how your code would behave for the given input. **NEXT**, add `cout` statements at intermediate points. It is usually a **GOOD** strategy to place one `cout` in each branch of each `if`..`else if`..`else` statement or after any important computation (to print out the updated variable). Run the program and compare the output to what you expected or desired to happen and see WHERE it diverged from that expectation.
5. Fill in the test cases to the comments area at the top to be eligible for a score of 100.

Please post any questions on our Q&A website.

|||important

## Important:

**Be sure to mark your assignment complete to get credit!**. Failure to do so will lead to 0 points on the assignment.
|||
