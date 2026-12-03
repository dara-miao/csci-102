#include <iostream>
#include <string>
using namespace std;

int main()
{
  int x = 0;
  int y = 1;
  while (!((x % 5 == 0) && (y % 64 == 0)))
  {
    x++;
    y *= 2; 
  }
  cout << x << " " << y << endl;
  return 0;
}