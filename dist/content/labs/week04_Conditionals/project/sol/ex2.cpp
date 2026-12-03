// Program to find the proportional value
#include <iostream>
#include <iomanip>
using namespace std;

int main() {
  int a, b, c;
  cin >> a >> b >> c;
  cout << fixed << setprecision(1);
  cout << "d = " << (double) b * c / a << endl;

  return 0;
}