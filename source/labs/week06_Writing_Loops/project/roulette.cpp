#include <ctime>
#include <iomanip>
#include <iostream>

using namespace std;


string pickRandomColor(string color1, string color2);


int main() {
  /*
  The below simulates the game roulette.

  Modify the below code so that the user will continue betting until they (1)
  run out of money or (2) double their money.

  */
  srand(100); // Ignore this

  string betColor, landedColor;
  int bankBalance, betAmount;

  cout << "What is your bank balance?" << endl;
  cin >> bankBalance;
  cout << "How much would you like to bet in each hand?" << endl;
  cin >> betAmount;

  /* Pick which color to bet on */
  betColor = pickRandomColor("red", "black");

  /* Spin the wheel and drop in the ball.
     See what color the ball lands on.
     Returns random choice of "red" or "black"
  */
  landedColor = pickRandomColor("red", "black");
  
  if (betColor == landedColor) {
    bankBalance += betAmount;
  } else {
    bankBalance -= betAmount;
  }

  cout << "Final balance: $" << bankBalance << endl;
  if (bankBalance < betAmount) {
    cout << "Funds insufficient to continue playing" << endl;
  }
  return 0;
}


/**
 * Picks one of two colors, with equal probability.
 *
 * @return color1 or color2, with equal probability.
 ********************************************************************************/
string pickRandomColor(string color1, string color2) {
  if ((rand() % 2) == 1) {
    return color1;
  }
  return color2;
}