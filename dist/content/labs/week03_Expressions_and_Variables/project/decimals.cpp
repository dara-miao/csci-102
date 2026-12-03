#include <iostream>
#include <iomanip>
using namespace std;
int main()
{
  double mypi = 3.14159;
  cout << "Before: " << mypi << endl;
  // These manipulators tell cout to print doubles
  // accurate to 2 decimal places
  cout << setprecision(2) << fixed; 
  cout << "After: " << mypi << endl;
  return 0;
}
