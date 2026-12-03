#include <iostream>
using namespace std;

int main() {

  for(int i=1; i <= 5; i++) {
    for(int k=0; k < 8; k++) {
      cout << i*100+k << " ";
    }
    cout << endl;
  }
  return 0;
}
