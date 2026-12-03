#include <iostream>
using namespace std;

int main()
{
  int a = 24, b = 9, x, y;
  for(int i=2; i <= 4; i++){
    x = a;
    y = b;
    while( y != 0 ){
      int t = y;
      y = x % y;
      x = t;
    }
    cout << x << endl;
    a += 3;
    b *= i;

  }
  return 0;
}