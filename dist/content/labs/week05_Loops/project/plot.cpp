#include <iostream>
#include <iomanip>
using namespace std;

int main() {
  double m, b;
  int x;
  double y;
  cout << fixed << setprecision(3);
  cout << "Enter the slope and intercept (m and b): " << endl;
  cin >> m >> b;

  // Note: the I/O manipulator setw(n) makes the
  // next value output to use n spaces even if 
  // not needed. This allows nice visual tables
  // to be printed 
  cout << setw(8) << "x" << setw(8) << "y" << endl;
  x = -1;
  y = m*x + b;
  cout << setw(8) << x << setw(8) << y << endl;
  x = 0;
  y = m*x + b;
  cout << setw(8) << x << setw(8) << y << endl;
  x = 1;
  y = m*x + b;
  cout << setw(8) << x << setw(8) << y << endl;
  return 0;
}