#include <iostream>
using namespace std;
int main(){
  int a[5] = {1,2,3,4,5};

  int sum_a = 0;
  for (int i = 0; i < 5; i++){
      sum_a += a[i];
      if(i != 0) {
        a[i-1] = a[i];
      }
  } 
  a[4] = sum_a;
  
  int b[5] = {5,4,3,2,1};
  int sum_b = 0;
  for (int i = 0; i < 5; i++){
      sum_b += b[i];
      if(i != 0) {
        b[i-1] = b[i];
      }
  } 
  b[4] = sum_b;

  if ((sum_a == 15) && (sum_b == 15) && (a[0] == 2) && (b[0] == 4)) {
     cout <<"CORRECT" << endl;
  }

  return 0;
}