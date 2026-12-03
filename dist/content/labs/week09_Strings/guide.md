# Week 9 - Strings (Codio guide)

<!-- guide page 1 -->
1. Week 9 - Strings
Overview of Material
This week we will practice using strings.
Exercises
Work through the following exercises with your instructor.

---

<!-- guide page 2 -->
2. Char Arrays vs C++ Strings
Pick 1-2 of the following topics to review, looking at the difference between character arrays and C++ strings.
cout
Both char arrays and C++ print as expected with cout.
Char Array
char weather[6] = "rainy";
cout << weather; // works!

C++ String
string weather = "rainy";
cout << weather; // works!

cin
Char arrays are fixed length. If a user input is longer than the char array has space for, the program will write the characters into space that hasn�t been allocated to the char array. This can overwrite information needed for other parts of the program.
C++ strings are variable-length. C++ strings will grow in size to accommodate long user inputs.
Char Array
Imagine the user enters "heatwave".
char weather[6];
cin >> weather; // compiles, but unsafe!

C++ String
string weather;
cin >> weather; // safe!

Reassignment
You can�t reassign char arrays with string literals. Char arrays can only be modified one character at a time (i.e. weather[0] = 'r', weather[1] = a, �).
You can re-assign C++ strings with string literals.
Char Array
char weather[6] = "sunny";
weather = "rainy" // doesn't work!

C++ String
string weather = "sunny";
weather = "rainy"; // works!

Comparison
Comparing char arrays (i.e. using ==, <, >) does not compare the arrays lexicographically.
Comparing strings (i.e. using ==, <, >) does compare the strings lexicographically.
Char Array
char weather[6] = "sunny";
if (weather == "sunny") { // doesn't work!
  cout << "Go outside" << endl;
}

C++ String
string weather = "sunny";
if (weather == "sunny") { // works!
  cout << "Go outside" << endl;
}

Include
No includes are needed to use char arrays.
To use C++ strings, you must include string in your program.
Char Array
using namespace std;

int main() {
  char weather[6] = "sunny"; // works!
  return 0;
}

C++ String
#include <string>
using namespace std;

int main() {
  string weather = "sunny"; // works!
  return 0;
}

Practice
Assume that the below problems have all needed #include statements at the top.
Practice

What will be the result of the following code if the user types in rainy.

char weather[5];
cin >> weather;

if (weather == "rainy") {
  cout << "Bring an umbrella!" << endl;
}


Prints �Bring an umbrella� and moves the cursor to a newline

Compiles but produces undefined behavior

Does not compile

Check It! (3 left)
Practice

Indicate which lines (if any) will either not compile or not work as intended. Check all that apply.

string yesterdaysWeather = "rainy";  // Line 1
char todaysWeather[5];               // Line 2
if (yesterdaysWeather == "rainy") {  // Line 3
  todaysWeather = yesterdaysWeather; // Line 4
} else {
  todaysWeather = "clear";           // Line 6
}
cout << todaysWeather << endl;       // Line 8



Line 1

Line 2

Line 3

Line 4

Line 6

Line 8

Check It! (3 left)
Exercises
Work through the following exercises with your instructor.
PreviousNext

---

<!-- guide page 3 -->
3. String (True/False)
String (True/False)
Review the code in stringTF.cpp. Answer the following true/false questions.
#1

The code in section (A) will print out �hello cs� and move the cursor to a new line.

True

False

Check It! (3 left)
#2

The result text printed by the code in section (B) will never contain spaces even if the user typed in text that did contain spaces.

True

False

Check It! (3 left)
#3

The code in section ( C ) will print out �hello csci102� and will move the cursor to a new line.

True

False

Check It! (3 left)
#4

The code in section ( D ) will print out �102� and move the cursor to a new line.

True

False

Check It! (3 left)
#5

The code in section (E) will print "traveler", "trojans", and "fall-break!", each on new lines.

True

False

Check It! (3 left)
PreviousNext

---

<!-- guide page 4 -->
4. Tracing Exercise
Tracing Exercise
Consider the following program. Assume the user types abcdef when prompted; trace to predict the output.
#include <iostream>
using namespace std;

int main()
{
    // 6 locations + 1 for the null character 
    char input_str[7];

    cout << "Enter a 6 character string: " << endl;
    cin >> input_str;

    for(int i = 0; i < 6; i++){
      char temp;
      int j = (i+1)%6;
      temp = input_str[j];
      input_str[j] = input_str[i] + 1;
      input_str[i] = temp;    
    }

    for(int i = 0; i < 6; i++)
    {
        cout << input_str[i];
    }
    cout << endl;
    return 0;
}

tracing-test
�
�
Check It! (2 left)
PreviousNext

---

<!-- guide page 5 -->
5. Coding Exercise
Ex. 1: Capitalization
You decided to go on The Internet so you can update your MySpace and use AOL Messenger. Unfortunately, you�ve found someone on The Internet who is WRONG about something! This simply cannot stand, so you decide to send them a message explaining why they are incorrect.
However, you�re afraid someone might not get your meaning clearly, so you decided to turn some of the words in your message to all capital form as they�ll gain more attention. You then develop a program to help you do the capitalization. The program takes whatever word you type and will turn all lower-case letters into capital letters. It should also turn the period point in the end into an exclamation mark if the word has one. You can assume the word contains only English letters and periods.
Example:
Imagine you were going to type the message:
�Hello dear sir, but Bulbasaur isn�t the best starter Pokemon.�
But for now you type only the LAST word: Pokemon. as input of the program.
The program should then output POKEMON!.
To help, C++ has a library <cctype> that you can #include. In that library is a function toupper(char c) which will return an input lower-case char to an upper-case char.
For example:
char c = toupper('a');
cout << c << endl; // prints 'A'

You may use that function to do the conversion to upper-case. But that is the ONLY function from the <cctype> library you are allowed to use. All other work must be done "manually".
capitalization-test-suite
Check It!
Ex. 2: Extract Password
A strange password input system is implemented by a company. The password is hw due thursday. The company wants to use a single cin statement to read the password from the user, but since cin stops at spaces, that will not work. Further, the company wants to obfuscate the real password by allowing more text to be typed �around� the actual password text. So, the gameplan is to receive a long string from which you will extract characters to match the password. The rules are as follows:
You will receive only 1 string without spaces.
You should only consider the text AFTER the last q character and ignore everything before. If there is no q in the user input, just use the full string they typed.
From the resulting text (i.e. the text after the last q):
Any capital letters should be discarded
A * character should be converted to a space char ' '.
Only after that should you compare the resulting string to the password and output
Match if the resulting text matches the password
NoMatch, otherwise.
You must use the following in your program (so that you practice the concepts we want you to learn):
Use of one call to either version of .substr()
Use of .size()
Comparison of string types.
Use of + or += for string concatenation/appending. For this, we recommend you build the final password from the user text by appending one character at a time using +=.
Here are some tests we encourage you to try BEFORE running the automated tests:
Test 1
Input: qhwnotdueqhw*due*thursday
Output: Match
First only consider the text after the LAST q (i.e. hw*due*thursday), and throw out capital letters (there are none), and convert * to spaces. This leaves us with hw due thursday
Test 2
Input: hw*due*thursdayqqqq
Output: NoMatch
No text exists after the last q.
Test 3
Input: qAhBw*XYZdueF*GthursdayLMNO
Output: Match
First only consider the text after the LAST q (i.e. hw*due*thursday), and throw out capital letters (there are none), and convert * to spaces. This leaves us with hw due thursday
extract-pwd
Check It!
PreviousNext

---

<!-- guide page 6 -->
6. Challenge Exercise
Challenge: Secret Agent
This is an optional challenge exercise. You do NOT necessarily need to complete it.
You are a secret agent infiltrating a top security facility trying to find an advance copy of the next Marvel movie. You�ve made it undetected to a safe where you think the movie is stored, but you have to decipher a code word to unlock the safe.
Through research done at your spy agency, you know that the way to decode the given word is with some variation of a shift cipher. A shift cipher consists of shifting all of the letters in a word back by the same amount (for a shift amount of 1, �bcd� turns into �abc�). Essentially, each ASCII character should reduced by a given shiftAmount.
The code you must decipher is tricky and adds a certain number of garbage (filler) characters at the start of the code to try to throw you off. Luckily, you can quickly send the code to your spy agency to find out how many garbage characters there are and how much the code is shifted by.
Your job is to read the code and use the information you got from your spy agency to shift the code using a shift cipher program that you must implement. At the end, you can compare what you think the deciphered code is with the key and the safe will either open or explode depending on if you deciphered the code correctly!
As an example, if the secret code is abc and the code word given to you is zzbcd with shiftAmount = 1 and numGarbChars=2 then you should drop the first 2 chars (i.e. zz) and then take away 1 from each remaining ASCII character (i.e. bcd => abc). You do NOT need to handle situations where the shift causes you to go beyond �z� or before �a�.
We recommend you try the code, and if you get stuck, we have provided some hints below.
secretAgent-test-suite
Check It!
.
.
.
.
.
.
.
.
.
Hints
To remove the garbage characters, consider how to user .substr().
To perform the shift, remember you can add and subtract numbers from ASCII characters.
PreviousNext

---

<!-- guide page 7 -->
7. Open-Ended Help
HW 5 and Open-ended Help
We encourage you to spend any reamining time working on HW5 and asking for help from the TA.
Or, if you have any other questions, please ask!
Mark as CompletedPreviousBack to dashboard