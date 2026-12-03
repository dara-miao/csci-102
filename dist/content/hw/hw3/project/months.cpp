//------------------------------------------------
// Name: dara miao
// E-mail: dmiao@usc.edu
//------------------------------------------------

//------------------------------------------------
//--- If you wish, you may delete the comments ---
//---       below after you read them          ---
//------------------------------------------------

// Write your C++ program below to compute
// the days in a given month/year. Be sure
// to add appropriate #includes and other 
// necessary statements.  Also be sure to add
// comments and indent your code neatly.

// ------------ Add #includes and other statements here ----------

#include <iostream>
using namespace std;


int main()
{
    
  // perform a cin to obtain the month and year without a prompt

int month, year;
int days;

cin >> month >> year;

  // First determine if the given year IS a leap year and set a
  // Boolean variable to 'true' or 'false' apporpriately.

bool ifLeap = false;
if ((year % 4 == 0 && year % 100 != 0) || (year % 400 == 0)){
  ifLeap = true;
}

  // Then use that Boolean and the month information to determine
  // the appropriate number of days in the month.

  if (month == 2) {
  if (ifLeap) {
    days = 29;
  }
  else {
    days = 28;
  }
}
else if (month == 4 || month == 6 || month == 9 || month == 11) {
  days = 30;
}
else {
  days = 31;
}

  //Output the result in the following format
  //cout << "There are " << days << " days in that month" << endl;

cout << "There are " << days << " days in that month" << endl;

  return 0;
}

