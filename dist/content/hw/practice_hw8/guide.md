<!-- page 0 -->
Current layout: 1 Panel with tree
1. Introduction
In this homework you will develop a game that requires use of functions, arrays, and strings. More details are on the next page.
Academic Integrity
Please review the policies in the syllabus about allowed use of external resources (generative AI tools or plugins, collaboration and help from other students, etc.) For HW, use of external resources is generally DISCOURAGED but allowed. You will do the best in this and future courses if you start early and struggle with the assignment, trying to do it on your own with only help from course staff. But you may follow the policies described in the syllabus about appropriate use of external resources if you are unable to finish on your own. However, you must complete the questions about what resources you used on subsequent guide pages before you Mark as Complete your assignment.
Submission
Once you feel your code is correct, you can run each test. The vast majority of points you earn for this assignment come from these tests. You may review the output report from each test. If it indicates failures, you should attempt to fix the issues and rerun the test. The report will indicate what inputs where used that failed to lead to correct behavior so that you can duplicate it yourself by running from the terminal.
Important
Once you are happy with your programming assignment you must “Mark as Complete” in order to stop the clock and avoid any late penalties. The only way to submit an assignment on time is to mark it as complete before the deadline.
Very Important: It is possible to re-open your assignment for resubmission if you decide to keep working after you have marked it as complete. However, if you do this after the due date you will incur penalties as specified in the syllabus.
Click next to begin…
Next

---

<!-- page 1 -->
Current layout: 1 Panel with tree
1. Introduction
1. Introduction
In this homework you will develop a game that requires use of functions, arrays, and strings. More details are on the next page.
Academic Integrity
Please review the policies in the syllabus about allowed use of external resources (generative AI tools or plugins, collaboration and help from other students, etc.) For HW, use of external resources is generally DISCOURAGED but allowed. You will do the best in this and future courses if you start early and struggle with the assignment, trying to do it on your own with only help from course staff. But you may follow the policies described in the syllabus about appropriate use of external resources if you are unable to finish on your own. However, you must complete the questions about what resources you used on subsequent guide pages before you Mark as Complete your assignment.
Submission
Once you feel your code is correct, you can run each test. The vast majority of points you earn for this assignment come from these tests. You may review the output report from each test. If it indicates failures, you should attempt to fix the issues and rerun the test. The report will indicate what inputs where used that failed to lead to correct behavior so that you can duplicate it yourself by running from the terminal.
Important
Once you are happy with your programming assignment you must “Mark as Complete” in order to stop the clock and avoid any late penalties. The only way to submit an assignment on time is to mark it as complete before the deadline.
Very Important: It is possible to re-open your assignment for resubmission if you decide to keep working after you have marked it as complete. However, if you do this after the due date you will incur penalties as specified in the syllabus.
Click next to begin…
Next

---

<!-- page 2 -->
Current layout: 3 Panels with treePanel 0: opened file candycatcher.cppPanel 1: terminal command:
2. CandyCatchers
Candy Catchers
Import Note: We will NOT provide Compile and Run and Run scripts for you. You will need to compile your code into an executable candycatcher manually at the terminal command line using g++. Our submission test requires this. Similarly, to use the Codio debugger, you must have compiled your code using the -g flag with g++ and have the executable named candycatcher. Please review the Unit 4d slides on Compiling and Debugging for explanation on how to compile at the command line.
Description & Requirements
Congratulations… you’ve just been hired at a game design company! Your first project is to design a game called "Candy Catchers". In this game, players will compete to collect as much candy as possible in a “Hunger Games”-style arena. Beware – a “Big Bully” with a sweet tooth hides somewhere in the arena. As the players collect candy, their scores will be updated on a leaderboard and displayed so that the players’ hometown “Districts” can cheer them on. Several rounds of events will take place as the players explore. Some events will cause players to gain candy; others will cause them to lose some of their candy. After all the rounds are finished the player with the most pieces of candy to be the winner! You will interact with the user with cout and cin statements. At the start of the program, the user can add players and initial candy counts (1 or more). You will then enter a sequence of “actions” that will affect the candy count of the players and drop/delete any player whose count is 0, and print the leaderboard before repeating for the next action. In addition, your leaderboard should be displayed in descending sorted order (i.e. most to least). In other words, it should reorder based on changed candy counts of the players. Consider the following list:
Batman 8
Spiderman 7
Trevernoah 6
Katnisseverdeen 4
Peterparker 2

If Peterparker collects 3 more candy pieces, then your new list should look like this:
Batman 8
Spiderman 7
Trevernoah 6
Peterparker 5
Katnisseverdeen 4

In other words, Peterparker should be moved up on the leaderboard.
You may choose to use any sorting algorithm for the leaderboard – we want to give you flexibility in your implementation. Thus, there is no ordering constraints on players that are tied. We only require that players with different candy counts must be sorted higher to lower.
At most your program needs to store 20 players. To store your data you must use two arrays (failure to do so will lead to no points awarded for the assignment). The first, players will store the names of the players and the second, candy will store the corresponding number of candy pieces held by each player. The candy count at location i in the candy array is the candy count for the player at location i in the player array. See the example below:
players[0] = "Batman"              candy[0] = 8
players[1] = "Spiderman"           candy[1] = 7
players[2] = "Trevernoah"          candy[2] = 6
players[3] = "Peterparker"         candy[3] = 5
players[4] = "KatnissEverdeen"     candy[4] = 4

While we will declare these arrays to be of size 20, we must also keep track of how many players are CURRENTLY in the game. This can be done with a separate integer that tracks how many players are currently playing (remember once a player reaches 0 pieces of candy, we delete that player). We will always pass these two arrays and the current number of players being stored in the arrays as arguments to your various functions. Remember, you can modify the value of an array directly in a function, unlike trying to modify a scalar (single) variable like an int (which is passed-by-value…i.e. a copy is passed). Refer to the class slides on argument passing or your lab exercises for more details.
For this assignment, you have some flexibility in how you decide to implement the various requirements. Like the last assignment, we will provide some functions headers and you must write their implementations, but this time, you must also write a majority of the main() function and where to call the functions you wrote. You may also create additional functions of your own, if you see fit. One function: dropLosers() is completed for you in the skeleton code and you may use it as a sample of how to approach various aspects of moving data around in the arrays.

/**
 * Prints the leaderboard in the appropriate (sorted by candy count) order
 *
 * Parameters:
 *   players: Array of player names
 *   candy: Array of candy counts (candy count at location i corresponds to
 *          the player name at location i in the players array)
 *   numplayers: Number of players and candy counts in the respective arrays
 */
void printLeaderboard(string players[], int candy[], int numplayers);


/**
 * Update the candy count of the given player to reflect the number
 * of pieces of candy they found. Do nothing (just return)
 * if the given player does not exist in the arrays already
 *
 * Parameters:
 *   players: Array of player names
 *   candy: Array of candy counts (candy count at location i corresponds to
 *          the player name at location i in the players array)
 *   playerName: Name of the player to update
 *   candyFound: Number of pieces of candy found by playerName
 *   numplayers: Number of players and candy counts in the respective arrays
 *
 */
void struckGold(string players[], int candy[], string playerName, int candyFound, int numplayers);

/**
 * Add 2 to all player candy counts that are still in the game.
 *
 * Parameters:
 *   players: Array of player names
 *   candy: Array of candy counts (candy count at location i corresponds to
 *          the player name at location i in the players array)
 *   numplayers: Number of players and candy counts in the respective arrays
 *
 */
void rainingCandy(string players[], int candy[], int numplayers);

/**
 * Cut in half all candy counts of players who are in even positions on the
 * leaderboard (0-indexed). Use integer division, since the big bully
 * is greedy and doesn't like "half" pieces of candy.
 *
 * Parameters:
 *   players: Array of player names
 *   candy: Array of candy counts (candy count at location i corresponds to
 *          the player name at location i in the players array)
 *   numplayers: Number of players and candy counts in the respective arrays
 *
 */
void theft(string players[], int candy[], int numplayers);

/**
 * Gives one piece of candy from the top player to each other player in
 * reverse order.  Starting from the last player, Big Bully takes one
 * piece of candy from the top player and gives it to the last place player,
 * then repeats for the second  to last player, continuing until the top
 * player is out of candy or we've given one piece of candy to every other
 * player (i.e. we've reached the 2nd place player).
 *
 * Parameters:
 *   players: Array of player names
 *   candy: Array of candy counts (candy count at location i corresponds to
 *          the player name at location i in the players array)
 *   numplayers: Number of players and candy counts in the respective arrays
 *
 */
void toughLuck(string players[], int candy[], int numplayers);


/**
 * Returns the index of the specified player or -1 if it doesn't exist
 *
 * Parameters:
 *   players: Array of player names
 *   playerName: Name of the player to search for
 *   numplayers: Number of players in the players arrays
 *
 * Returns: Index of given playerName or -1
 */
int findPlayer(string players[], string playerName, int numplayers);

/**
 * Prints the main menu and returns the integer selection the user
 * wants to perform.  If the user provides an invalid selection,
 * simply return -1 which the calling function (e.g. main() can
 * use to detect the error.
 *
 * Returns: integer selection of the user or -1 if the selection
 *  was invalid
 */
int printPromptAndGetInput();


/**
 * Sort the player and candy array from highest candy count to lowest.
 *
 * We recommend one of the simplest sorting algorithms:  Selection sort
 * Look at the class notes or online resources for how to implement this.
 *
 * Parameters
 *   players: Array of player names
 *   candy: Array of candy counts (candy count at location i corresponds to
 *          the player name at location i in the players array)
 *   numplayers: Total number of players
 */
void sortLeaderboard(string players[], int candy[], int numplayers);

/**
 * Delete the given player and its corresponding candy count from the arrays
 * by moving all later players/candy counts up one spot, overwriting the
 * player to be deleted.  This function will be called by dropLosers()
 *
 * Parameters:
 *   players: Array of player names
 *   candy: Array of candy counts (candy counts at location i corresponds to
 *          the player name at location i in the players array)
 *   playerName: Name of the player to delete
 *   numplayers: Number of players and candy counts in the respective arrays
 *
 * Returns: false if the specified player does not exist, or true if
 *          the player was successfully deleted.
 */
bool deletePlayer(string players[], int candy[], string playerName, int numplayers);

/**
 * Delete all players from the game who do not have positive candy counts.
 *
 * Note that when a player is deleted, the index of other players may
 * shift, so special care must be taken.
 *
 * Parameters
 *   players: Array of player names
 *   candy: Array of candy counts (candy count at location i corresponds to
 *          the player name at location i in the players array)
 *   numplayers: Total number of players before deleting.
 *
 * Returns: the number of players remaining after deleting.
 */
int dropLosers(string players[], int candy[], int numplayers);

/**
 * Allows player names to be displayed with spaces, even
 * though the user enters them without spaces.
 * 
 * Breaks up a string at capital letters and inserts spaces 
 * So if the input is "MaryAnnSmith" return "Mary Ann Smith".
 * If the first letter is a capital, do not put a space before it.
 *
 * Parameters:
 *  in: string with no spaces
 *
 * Returns: a version of the string with spaces
 */
string breakStringAtCaps(string in);

The skeleton
You’ll find the skeleton in candycatcher.cpp. Remember, you must follow the guidelines and produce the return values that are provided in the comments above each prototype in the skeleton code. Those comments act as requirements just as much as this writeup does.
Getting Input (Initializing the game)
You should first prompt the user by asking how many players will join the game (1 - 20 inclusive).
You will then accept that number of player names and starting candy count – in other words, you should prompt the user to enter a name and initial candy count for each player in the game (separated by a space). So the initial input should look like this:
*Your prompt for number of players:*
4
*Prompt to enter name and starting number of candies*
Katnisseverdeen 4
*Prompt to enter name and starting number of candies*
Peterparker 2
*Prompt to enter name and starting number of candies*
Batman 5
*Prompt to enter name and starting number of candies*
Clarkkent 1

After the user has input all the players, you should output the initial sorted leaderboard like this:
Initial Leaderboard:
Batman 5
Katnisseverdeen 4
Peterparker 2
Clarkkent 1

Getting Input and Applying Game Actions
You will then repeatedly ask the user to choose one of the 4 possible events to perform, quitting the game only when the user enters 0 as their choice. Each event will correspond to a function that you must implement. Each event will also potentially require additional user input – e.g. “Struck Gold” will require the user to enter a player name and a candy count. You should prompt the user with this menu for each round of the game:
What event will occur this round?
0. Quit
1. Struck Gold: Player "x" finds "y" pieces of candy
2. Raining Candy: All players collect 2 pieces of candy
3. Theft: Big Bully steals half of the candy of all even-index players (minimum 1 piece)
4. Tough Luck: Big Bully gives one piece of candy from the top player to each other player in reverse order.

Using cin you can get the menu choice (the user will type the integer number of the desired option), get any additional information needed by that choice, the carry out the appropriate action:
Strikes Gold: When a player “Strikes Gold” the user will enter the name of the player (string) and the size of the candy stash discovered (int). You must increment that player’s candy count by the specified amount.
Raining Candy: When it is "Raining Candy", everyone in the game who has not lost yet (gone to 0 pieces), receives 2 pieces of candy.
Theft: When “Theft” occurs, the Big Bully steals half of the candy of each player at an even index on the leaderboard. The Big Bully is greedy, so for people with an odd number of pieces, he rounds up (effectively rounding DOWN for the player’s remaining candy). So in the example above, Batman (at the 0th index) would go from 5 pieces to 2 (5/2=2.5, rounding down to 2). Peterparker (at the 2nd index) would go from 2 pieces to 1 piece.
Tough Luck: When “Tough Luck” happens, the Big Bully takes pieces of candy from the top player and gives 1 piece to all other players in reverse order (from last place to 2nd place) until the the top player runs out of candy or we give 1 piece to every other player (which ever comes first).
Important Note: cin breaks at whitespace. So even if the user types 1 Batman 5 after the menu appears you don’t have to get all 3 items at once. You can use cin to just get the menu choice (i.e. the first integer) then use some if statements to process what choice the user made, and based on that choice you can then use cin to get what you expect next from the user (i.e. Batman and 5).
Another implication of how cin works is that if a player used more than one word for their name, we would not know how many strings to receive via cin (since cin stops at whitespace and we wouldn’t know what to expect next another word or the candy count). If we entered option 1 as: 1 Katniss Everdeen 2 we would not be sure what we’re getting after the first word (i.e. Katniss). Will it be an integer candy count or a string? And, unfortunately, with cin we have to know what type to expect so we can use that type of variable. Thus, we will write all player names as 1 word like: KatnissEverdeen using capital letters if we desire to delimit each word. Below, we explain an additional feature that you will implement to receive the names as 1 word, but adding spaces wherever we see capital letters when we print out the names to the leaderboard.
You will need to write main() yourself and call your various functions. A general gameplan for main() is:
Get the initial game and player data
Enter a loop that continues receiving actions until the user chooses to quit.
On each iteration
Print out the event menu and get the user’s choice
Determine which choice was entered and get any other necessary input
Call an appropriate function and/or update some variable(s) as necessary to process the event
Delete any players who have gone to 0 or below
Sort the remaining list of players from highest to lowest candy count
Output the newly sorted leaderboard ensuring the word Leaderboard is printed on a line immediately followed by the sorted player list. See note below.
Notes:
Our automated tests check your work by looking for the word Leaderboard (case does NOT matter) on one line immediately followed by the sorted player list, with 1 line per player and then a BLANK line between the end of the leaderboard and the next output (i.e. the next prompt) For example, we expect this format:
LEADERBOARD:
Batman 5
Katnisseverdeen 4
Peterparker 2
Clarkkent 1


You are welcome to include other words like Initial Leaderboard or Final Leaderboard as long as Leaderboard is on the line before the player list. Also, we expect that each player’s output on the leaderboard takes 1 line and no blank lines are found in between. In other words, the following examples would NOT be acceptable.
LEADERBOARD:

Batman 5
Katnisseverdeen 4
Peterparker 2
Clarkkent 1

or
LEADERBOARD:
Batman 5

Katnisseverdeen 4

Peterparker 2
Clarkkent 1

Finally, be sure that you print the correct leaderboard whenever your program quits. And remember to leave a blank line after the last player printed on the leaderboard.
Assumptions and Errors Checks
Your program can make these assumptions:
You may assume the user will not enter players with duplicate names.
During initial data entry, you may assume the user will not enter players with a candy count of 0 or less.
Your program should check for the following errors:
If, for the “Struck Gold” event option, the user enters a number that is 0 or less, output a message: Bad candy count...ignoring and do not carry out the request (simply go on to the next iteration of your main loop to print out the menu and take in a new choice).
If, for the “Struck Gold” event option, the user enters a player name that doesn’t exist on the leaderboard, output a message: Invalid player...ignoring.
If, the user types in a menu selection other than 0-4, output the error message Bad event option. Go on to the next round/iteration.
Remember: If the leaderboard ever becomes empty, you must quit the program by printing the blank leaderboard (i.e. Leaderboard followed by a blank line) and exiting the program.
Notes
To implement your core functionality you must sort the leaderboard after each event, since the “Theft” and “Tough Luck” events depend on the current order of the leaderboard. We recommend using a bubble sort algorithm or selection sort algorithm. You can choose the one you think is easiest to implement.
Final Feature: Spaced Names
Once all the other features work, implement the breakStringAtCaps() function and integrate it into your program so that all player names typed as one word with capital letters will be printed as separate “words” with spaces inserted before each capital letter. In this way, the user can continue to type names without spaces (e.g. KatnissEverdeen) to make the cin process easier and you should also store the names without spaces, but when you print the leaderboard, you will use the following function to print the names with spaces (i.e. Katniss Everdeen with spaces added to the string that can then be output). Remember, we don’t store these spaced strings/names, but only add the spaces when we output the leaderboard.
For example, if the user enters these players:
MaryAnnSmith 2
KatnissEverdeen 4
peterParker 3

Then, if your function was applied correctly, the list printed for choice 4 would yield:
peter Parker 4
Mary Ann Smith 3
Katniss Everdeen 2

Build and Run
Since we have taught you to compile your code using g++ and run your code on the command line, we have removed the Compile and Run and Run scripts. You will need to compile and test your code on your own in the Terminal window/area at the bottom of the Codio Editor window. The executable program must be named candycatcher. The automated tests will also NOT compile your code but expect that it is already compiled successfully.
Grading
**We encourage you to try to “play” the game yourself at the terminal before using our tests. Do sanity tests and ensure it behaves as you expect from our requirements. Only then run the following tests.
You can run the tests in batches
1.) Run the Basic and Advanced tests which test the game actions. These can be run even without implementing breakSpaceAtCaps() and will use one word names without capitals in the middle of the name.
2.) Once you have breakSpaceAtCaps() implemented correctly, you can run the Spacing tests.
3.) Finally, you can implement the error checks and message and test those.
Important: Before you run these tests you much recompile your code any time you change it and ensure the executable candycatcher exists and is up-to-date.
To pass the tests, we take your output and filter out ALL other printed information EXCEPT the leaderboards. This is what you’ll see in the .exp (which is our expected leaderboards initially and then after each operation) and your filtered output is in the .filtout files. So those should compare the same. If you see extraneous text in your .filtout file, it is likely because you haven’t followed the formatting guidelines in (having leaderboard printed on a line, followed by the sorted players and their candy counts, followed by a blank line before any subsequent output) OR you have an actual bug in the candy counts or ordering of some players.
CandyCatcher Basic Testcases
Check It!
CandyCatcher Advanced Testcases
Check It!
Candycatcher Spacing
Check It!
Candycatcher Errors
Check It!
Mark your program complete
Important:
First, you MUST complete this linked External Resources Usage Form (which requires you to login with your @usc.edu Google account).
Then be sure to mark your assignment complete to get credit!. Failure to do so will lead to 0 points on the assignment.
Mark as CompletedPreviousBack to dashboard