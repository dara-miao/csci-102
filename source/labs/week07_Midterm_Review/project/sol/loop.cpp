#include <iostream>
#include <cmath>
using namespace std;

int main(){
  int n, x, sum = 0;
  cin >> n;
  for(int i=0; i < n; i++){
    cin >> x;
    if( x < 10) {
      sum += x;
    }
  }
  cout << sum << endl;
  return 0;
}