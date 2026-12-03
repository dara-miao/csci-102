# Week 2 - Unit 1 and Codio Intro (Codio guide)

<!-- guide page 1 -->
1. Week 2 Lab - Codio Intro
Week 2 Lab
Welcome to CS 102 Lab. Labs will focus on practicing and applying concepts learned in lecture as well as introducing some useful tools and strategies for developing your programs. Take advantage of these times to get to know your TAs and fellow students as well as address any questions you have or to get help that you may need.
Introductions
Get To Know your TA/CP and fellow students.
Go Over Policies
Review the Lab Policies and ensure you understand them.
Discuss Lab Sign-in and/or Check-Off
Everyone should be on the sign-in sheet. If not, please let your CP/TA know.
While you will normally get credit for a lab by having the TAs check you off during the lab period for actively following along and attempting the given exercises, this lab will be graded CR/NC for completing the following activities and questions in this Codio lab. Please ensure you answer all the questions especially the course policies quiz at the end of this assignment.
Welcome
Welcome to CS 102 and to Codio. As discussed in the course syllabus, students will be using Codio to complete all homeworks, labs, projects, and some exams. To get you started, this lab was designed to get you accustomed to this online coding platform. The following topics will be covered:
How to create files
How to find files
How to find the guides for each assignment
How feedback boxes work
How to reset an assignment
How to use code playback (SUPER helpful if you want to roll back to previous code or you accidentally overwrite/delete some code.)
How to use interactive buttons
How to access test cases
How to use the command line
How to complete an assessment
Sounds pretty easy, right? Although the content won�t be asked on your next internship interview, being confident on these topics will definitely come to your aid at least once this semester.
To get started, click the right-facing arrow at the top of the page or the next button at the bottom of the page.

---

<!-- guide page 2 -->
2. Unit 1 Overview
Unit 1 Review
In Unit 1, we started to discuss basic programs that perform basic calculations and display the results. For these early programs that you write, there is a general template/patter. The general sequence is:
Prompt - Tell the user what input they must provide (usually via a cout command).
Input - Get the user input (usually from the keyboard via cin command)
Process - Manipulate and transform the input using arithmetic and other code constructs.
Output - Display the results (with another cout command).
which we will informally refer to as PIPO programs.
Below are some example programs:
Your Turn
As a group, think of a simple program that you might want to write that follows this template. Think of simple converters and calculator applications. Any problem involving conversion or transformation (units, theorems, familiar equations, etc.). In particular, define the inputs (and their types). What output data (and their types) would you need to produce.
The goal of Unit 1 is to give you the basic C++ tools and knowledge to write such applications. Stay tuned in lecture.
PreviousNext

---

<!-- guide page 3 -->
3. Variables
Variables and Types Review
Variables are storage locations (in computer memory) that can serve to hold the input values the user enters or to store temporary results that are computed as you process the inputs.
You should have learned the basic variables types in C++:
int and unsigned int (do you remember the difference?)
double
char
string
bool
Walk through these exercises and complete them as a group to review the basic data types described in lecture.

Suppose you�re designing a video game. For the following information from the game choose the best data type to store it.

The level the player has reached.

int

double

char

string

bool

Check It!
Correct!



Suppose you�re designing a video game. For the following information from the game choose the best data type to store it.

The (Euclidean) distance between the player and the nearest enemy.

int

double

char

string

bool

Check It!
Correct!



Suppose you�re designing a video game. For the following information from the game choose the best data type to store it.

The player�s name.

int

double

char

string

bool

Check It!
Correct!



Suppose you�re designing a video game. For the following information from the game choose the best data type to store it.

Whether the player has passed the current level.

int

double

char

string

bool

Check It!
Correct!



Suppose you�re designing a video game. For the following information from the game choose the best data type to store it.

The key on the keyboard that the user chooses for �jumping� (assuming the game allows configurable hot-keys).

int

double

char

string

bool

Check It!
Correct!
Your Turn
Consider and list (in your mind) what variables might be needed to handle a single transaction on an app like Uber, Venmo, or some other service?
PreviousNext

---

<!-- guide page 4 -->
4. Intro to Codio
What is Codio?
Simply put, Codio is a programming platform. It allows you to write and run code, save files, and use a terminal (command line) to access these features. You can have tabs at the top of the screen with multiple open source files and terminals. It is possible for you to customize your Codio layout, both through menu options as well as dragging and dropping tabs.
We will now take some time to introduce you to Codio and show you how to use it for writing programs along with some other useful features. First up, the part of Codio you are using right now, The Guide.
PreviousNext

---

<!-- guide page 5 -->
5. The Guide
What is a guide?
The guide will contain most of the actual assignment description, questions, and prompts. Most guides are formatted similarly. You�ll find:
Introductions explaining topics and goals
Major concept pages and background that gives examples and explanations
Procedures for what you are supposed to code, debug, and do.
Automated tests to test your code or questions to answer
Troubleshooting tips
Many questions you might have are explained in the guides for labs or homework. Take care to read over the content carefully!
Where is the guide?
Most of the time when you load an assignment the guide will be open for you, but in the case that it does not, or you navigate away from it, you may want to be able to pull it up again. To do so, on the menu bar, select Tools and scroll down the menu to Guide and select Play.
How to navigate the guide
All guides contain more than one page, arranged in an order. To view other sections out of sequence, the table of contents for the guide is very useful. Your guide will need to be open already, and in the top right corner will be a menu bar:


The choice on the far right will open up the table of contents for the lab. From there, just select the page you would like to navigate to!
PreviousNext

---

<!-- guide page 6 -->
6. Files
Creating a file
How to create a new file
Creating a file is a useful thing to know on Codio. The procedure is much the same as creating most file types on your computer - Codio needs to know what type of file it is, where it will be stored, and what it will be called.
To create a new file, locate the menu bar on the top of your screen:
To create a new file, you could select File and from the drop down menu, choose New File. A pop-up will open allowing you to enter a file name. The extension of the name designates the filetype. Common ones you might use:
.cpp (A C++ source code file)
.h (A C++ header file)
.txt (Generic text file)
The location the file is saved is chosen for you as the root folder.
In the next Guide page you will create a file, so no need to do it now.
Why would you want to create a file? Isn�t everything you need provided?
Often the files need will be provided. However, certain assignments may require you to write your own code. So you should feel comfortable starting files from scratch and then compiling that code into a program and running it.
How to open or find a file
How do you get access to files you create or which are provided for you?
There are two ways:
Using the Filetree
Using Open File
File tree Method
The file tree is a window that displays a map of all the files present in the project currently open. To open it, use the menu bar option View and select File Tree.
The window will show you all files in the root directory. This is also a place you can look at test cases provided to you.
Open File Method
Much like creating a file, use the File option on the menu bar to open the drop down menu. Select Open File to open a prompt. In the search text box, enter the name of the file you would like to open.
PreviousNext

---

<!-- guide page 7 -->
7. Code Feedback and Checkpoints
Checking your code
Most programs you write in Codio will have a suite of automated tests/checks that will validate the general correctness of your code. You can run these tests via a checkpoint box. The box will ensure the output of your code aligns with the assignment. Some things the tests look for:
correct numerical outputs
correct format of output statements
segmentation faults (program crashes)
infinite loops (via timeouts)
Checkpoint boxes can also include multiple choice, fill in the blank, and other kinds of tests.
As an example of code tests, let�s explore an example illustrating both a compiler error and one of the most common runtime errors made in assignments: incorrect output formatting.
Say you are asked to write a program that simply outputs Hello!!.
Examine the code to the right in the file hello.cpp which attempts to perform the specified task. Read the following 3 paragraphs fully before attempting to carry out their indicated instructions.
Run the test below by clicking on the button. It will attempt to compile and run the program. There is a compile error that you will need to fix, but the error itself should make the problem quite clear when you run the test.
Once you fix the compile error, a runtime error is also present that will prevent the test from passing, instead showing the difference between the expected output and the actual output of the program. For coding problems on homework and labs, you are free to fix your code when a test does not compile or pass and then try again until it does.
After running the test to see the initial compile error, fixing it, and then seeing the runtime error, update the code in hello.cpp to produce the expected output, and rerun the test until it passes.
Now carry out the tasks described above using the automated checker below which will attempt to compile and run your code.
hello-check
Check It!
LAST RUN on 9/2/2026, 11:18:13 AM
Check 1 passed
Note about output formatting
Generally, there will be an EXPECTED output formatting you need to follow to successfully get full credit for assignments. In the example above, the spaces before and after quotations allow the output to exactly match the requested output. Not only that, but it is more presentable. These details may not be directly stated, but will be visually apparent in the examples provided and highlighted by our tests (though it may take careful inspections to find). Pay attention to detail and to test-case output as this is key for a good programmer!
PreviousNext

---

<!-- guide page 8 -->
8. Compiling and Running Code
When you write your OWN programs there will not be automated tests and scripts that compile and run your code for you and tell you if there are errors. And even when those scripts do exist for your homeworks, it is good practice to try to compile and run the program on your own on simple input cases BEFORE you run the larger, more complex automated tests.
Typically, compiling and running a program require typing commands at a command line / terminal (more on this on the next page). But Codio provides a simple, one-click button that can speed that process for you on simple programs.
At the top menu-bar you should see a button in the middle labelled Compile and Run. If you ensure your active editor tab is a .cpp file (e.g. hello.cpp), then with 1 click, Codio will attempt the commands to compile and run your program for you. You may see compiler errors if the program is not valid C++ syntax, in which case you can edit your code and click the button again.
Try it now!
Using the Compile and Run button you can test any program you right, even when there are no automated scripts.
PreviousNext

---

<!-- guide page 9 -->
9. Terminal Basics, Compiling and Running
Terminal
What is a terminal?
A terminal, also known as a command line, allows us to create, navigate, delete, and compile files and then run tasks on a computer through text-input only (limited mouse interaction). Every OS (Mac, Windows, Linux) provides a terminal/command line utility to enter commands. So terminals are not unique to Codio.
This course might be your first time using the terminal, and that�s totally fine! Just know that it is very powerful and eventually will be FASTER than use a mouse and clicking. So you will absolutely need to practice using it to get the hang of it as all software developers are generally expected to have reasonable proficiency at the command line both in future CS courses and in industry.
How will I be using the terminal in this course?
You saw the terminal on the last page when you clicked "Compile and Run". A �terminal� appeared in the lower area of your screen to display the results of compiling (�building�) and running your program.
To start, we will minimize the use of the Terminal so you can focus on just the C++ source code (using the Compile and Run button instead.) Eventually, you can use the terminal on your own laptop to enter the same commands Compile and Run performed but on your own (provided you�ve installed a compiler on your laptop), so that if you aren�t using Codio, you will know how to compile and run a program.
Essentially, you will be able to use the terminal for:
Compiling your code
Running your code
Debugging your code
Directory Navigation (finding other files, etc.)
Tip: As you learn command line tools, practice them. Working knowledge will save you hours on assignments!
Access to Terminal
The terminal should already be launched and waiting in the bottom left panel. However, you can always open a new terminal, from the menu bar select Tools and scroll down to Terminal. A new terminal will pop up!
Terminal Commands
For just a simple practice, we�ll start with the basics:
how to compile code
how to run a program
Manually Compiling from the Terminal
While clicking the automated test buttons will implicitly compile and run your code, later in the semester (and in future CS courses) you�ll need to be able to compile your code and run your program manually from the terminal/command line.
g++ [name of source.cpp] -o [name of executable]
So if the file containing my program is hello.cpp you would type
g++ hello.cpp -o hello

Note: the only things that change are the source filename and the executable name.
How to run a program
Once you compile your code into an executable (as shown above) you can run it!
This is done by using ./ followed by the name of the executable. Using the example above:
./hello

Try it now
Use the steps described above to manually compile and run the code in prog1.cpp and name the executable prog1.
PreviousNext

---

<!-- guide page 10 -->
10. Code Playback
How to revert file content
Codio allows you to restore files, which is really handy when you accidentally delete it or try some new experimental code that adds a ton of bugs to your code. The feature is called code playback, it functions as a timeline of all edits made to any file.
To open this, from the menu bar select Tools and scroll down to Code Playback. This will pop open a window like this:
Select the file in question using the File icon in the window. You can now play through all the changes you made to the code since it was created.
To restore the file, use the play button and scroll until you get to a point in the file you want to keep, then copy and paste the contents to a new file, or write over the old file.
You can go ahead a try it now by:
Creating a new file and name it changes.txt in the root folder. (Instructions for creating a new file were in the previous guide page).
Make a series of changes (i.e. write some dummy text, wait a few seconds, write some more, wait another few seconds, etc.)
Then follow the procedure above to playback the changes you made.
You can also try it with hello.cpp to see the change you made to fix the program.
PreviousNext

---

<!-- guide page 11 -->
11. Windows
Managing Windows
During your work in this course you will often have multiple windows open in Codio. You might have any of these windows open:
Terminal
Files
Guide
Filetree
The goal of this section of the guide is to show you how to manage your windows, find them, open them, and move them around. We�ve already gone over how to access files, guides, the terminal, and filetree.
Changing the window
To change the view of the window by adding additional windows either vertically or horizontally, there are multiple options, but the simplest is to split the window.
To split the window, go to the menu bar and select View then scroll down to panels and look at the options:
Split horizontal
Split vertical
Join closest
Close
The split options will take you active window and split it. Your active window is where your cursor was most recently. Once you have split a window, join closest will undo this split. Lastly, close will shut the active window.
Notice that when you have split the window you now can drag and drop your tabs from one section to another.
PreviousNext

---

<!-- guide page 12 -->
12. Course Policy Quiz
Course Policies
Before you finish the lab, please read over the syllabus and answer the following questions:
HW-Late

When is the latest you can submit a homework (with late penalties)?

Up to 24 hours after the original deadline.

Until midnight of the day before the first exam following the original HWs due date (or the last day of classes for the last set of HWs).

There is no late submission of homeworks.

Check It!
Correct!
Lab-Absences

How many lab absences are you allowed without penalty?

None

1

2

3

Unlimited

Check It!
Correct!
Codio-Completion

When you believe you are done with a HW on Codio, what must you do?

Nothing, it will automatically look at your last modification date.

Mark the assignment as Complete.

Send an email to the instructor.

Check It!
Correct!
Assignment-Grading

For points derived from automated tests/grading on homeworks, if the tests fail, how much partial credit are you eligible to receive?

None

50%

You can still earn full credit if it�s a minor output/formatting error.

Check It!
Correct!
Regrades

How long do you generally have to contest a homework or lab grade once it is posted?

2 days

1 week

2 weeks

Any time until the end of the semester

Check It!
Correct!
Lab-Sections

You are free to attend an alternate lab section at your own discretion if something comes up and you can�t attend your registered lab section.

True

False

Check It!
Correct!
External-Help

When are you allowed to help others or use external resources (like generative AI tools)?

On the 1st version of a HW or Portfolio assignments

on written exams

on the programming exam

On the 2nd version of a HW or Portfolio assignments

Check It!
Correct!
genAI-Policy

You are ENCOURAGED to use AI on the 2nd version of your homework and portfolio assignments to help learn:

How to format and use appropriate style

Consider alternative methods of solving the problem.

More efficient coding styles.

All of the above.

Check It!
Correct!
Sources-of-Help

What should you do if you have questions or need help on the 1st version of the assignment?

A. Post on EdStem (privately, if desired)

B. Attend TA/instructor office hours or group tutoring hours (no need to schedule in advance)

C. Email the course staff directly

A and B

A, B, and C

Check It! (1 left)
Correct!
That�s it! You are done with first lab. While normally labs require your lab instructor to manually check you off, this first lab will be graded CR/NC based on your answers to the previous questions and exercise. Please note that any score above 50 will be assigned a full credit score of 100 when calculating your Lab grade at the end of the semester.
Mark as UncompletedPreviousBack to dashboard