#include <iostream>

using namespace std;

int main()
{
  int y[100];
  int m, b, x0, x1;
  cin >> m >> b >> x0 >> x1;

  int n = x1 - x0 + 1;
  for (int i = 0; i < n; i++) {
    y[i] = m * (x0 + i) + b;
  }

  // ===================
  //  Change just the ?? below
  // ===================
  // print all the y values on the same line
  // i.e. y(x0) y(x0+1) y(x0+2) ... y(x1)
  cout << "Y values:" << endl;
  for( int i = 0; i < n; i++){

    cout << y[i] << " ";

  }
  cout << endl;
  return 0;
}