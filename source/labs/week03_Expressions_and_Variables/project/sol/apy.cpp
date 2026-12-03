#include <iostream>
#include <cmath>
using namespace std;

int main() {
  double r;
  int n;
  cout << "Enter r and n: " << endl;
  cin >> r >> n;

  double apy = pow( (1 + r/n), n ) - 1;
      
  // Print out the answer (add your variable with the answer in the blank)
  cout << "APY is " << apy << endl;
   
  return 0;
}
