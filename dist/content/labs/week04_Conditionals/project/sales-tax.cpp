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

  // Add your code here



  if( /* add a condition here */ ) {
    cout << setprecision(2) << fixed << endl;
    cout << "Final price for " << state << " is " << finalCost << endl;
  }
  else {
    cout << "Invalid state" << endl;
  } 
  return 0;
}
