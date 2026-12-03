#include <iostream>
using namespace std;

int main() {
  int n;
  cin >> n;
  for(int i=0; i < n; i++) {
    for(int k=0; k <= i; k++) {
      cout << i << "," << n-k << " ";
    }
    cout << endl;
  }
  return 0;
}
