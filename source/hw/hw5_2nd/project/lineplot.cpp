#include <iostream>

using namespace std;

int main()
{
  int y[100];
  int m, b, x0, x1;

  cin >> m >> b >> x0 >> x1;

  // number of entries in use: x0, x0+1, ..., x1
  int n = x1 - x0 + 1;

  // sequential fill: index i holds y at x = x0 + i
  for (int i = 0; i < n; i++) {
    int x = x0 + i;
    y[i] = m * x + b;
  }

  cout << "Y values:" << endl;
  for (int i = 0; i < n; i++) {
    cout << y[i] << " ";
  }
  cout << endl;
  return 0;
}