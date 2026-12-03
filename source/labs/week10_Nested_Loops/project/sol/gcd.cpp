#include <iostream>
#include <iomanip>
using namespace std;

int main() {
   int x, y, gcd;
   cin >> x >> y;
   
   while(  ! (x == 0 && y == 0)  ) {
      while(y != 0){
         int t = y;
         y = x % y;
         x = t;
      }
      gcd = x;
      cout << gcd << endl;
      cin >> x >> y;
   }
   return 0;
}