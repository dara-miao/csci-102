#include <iostream>
using namespace std;

int main() {
  int a, b;
  cin >> a >> b;
  int quotient = 0;
  while (a >= 0) {
    a -= b;
    quotient++;
  }
  quotient -= 1;
  int remainder = a + b;
  cout << quotient << " " << remainder << endl;
}