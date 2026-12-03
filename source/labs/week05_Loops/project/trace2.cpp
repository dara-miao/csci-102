#include <iostream>
using namespace std;

int main() {
  int i, h, m = 0, p;
  cin >> h >> m;
  for( i=0; i < h-1; i++ ) {
    cin >> p;
    if(p > m){
      m = p;
    }
  }
  cout << m << endl;
}