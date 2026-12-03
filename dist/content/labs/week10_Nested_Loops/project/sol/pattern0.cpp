#include <iostream>
using namespace std;

int main() {
  // You may only use loops that run from 0 to 9 
  // (e.g. for(int i=0; i < 10; i++)  )
  // Consider if you want nested or sequential loops.
  for(int i=0; i < 10; i++) {
    cout << 2*i + 1 << " ";
  }
  cout << endl;
  for(int i=0; i < 10; i++) {
    cout << 4*i - 1 << " ";
  }
  cout << endl;
  return 0;
}
