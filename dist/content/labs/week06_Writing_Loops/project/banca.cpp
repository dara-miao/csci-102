#include <ctime>
#include <iomanip>
#include <iostream>

using namespace std;

void setSeed(); // Ignore this
int rollDie();  // Ignore this

int main() {
  /*
  The below simulates the casino game banca francesc.

  Modify the below code so that the user will continue betting until they (1)
  run out of money or (2) double their money.
  */

  int balance, betAmount, diceSum;
  cin >> balance >> betAmount;
  string bet; /* "high", "low", or "aces" */
  double randomNumber;

  setSeed(); // Asks for third input from user (can be any number), otherwise ignore

  int initialBalance = balance;

  // Randomly choose a bet of aces, high, or low
  randomNumber = rand() % 100;
  if (randomNumber >= 98) {
    bet = "aces";
  } else if (randomNumber >= 50) {
    bet = "high";
  } else {
    bet = "low";
  }

  diceSum = rollDie() + rollDie() + rollDie();

  if ((bet == "high" && diceSum >= 13) ||
      (bet == "low" && diceSum <= 8)) {
    balance += betAmount;

  } else if (bet == "aces" && diceSum == 3) {
    balance += betAmount * 61;
  } else {
    balance -= betAmount;
  }

  cout << "Final balance: $" << balance << endl;
  if (balance < betAmount) {
    cout << "Funds insufficient to continue playing" << endl;
  }
  return 0;
}

/**
 * Sets the seed of the random number generator based on user input.
 * ********************************************************************************/
void setSeed() {
  int seed;
  cin >> seed;
  srand(seed);
}


/**
 * Simulates one die roll.
 *
 * @return Random integer between 1 and 6, inclusive.
 ********************************************************************************/
int rollDie() {
  return (rand() % 6) + 1;
}