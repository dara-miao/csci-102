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

  if (state == "CA"){
    finalCost = origCost * 1.0725;
  }
  else if (state == "HI"){
    finalCost = origCost * 1.04;
  }
  else if (state == "FL"){
    finalCost = origCost * 1.06;
  }
  else if (state == "TX"){
    finalCost = origCost * 1.0625;
  }
  else{
    validState = false;
  }
  if(validState) {
    cout << "Final price is for " << state << " is " << finalCost << endl;
  }
  else {
    cout << "Invalid state" << endl;
  } 
  return 0;
}
