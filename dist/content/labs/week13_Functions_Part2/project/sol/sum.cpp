#include <iostream>
using namespace std;
int summation(int data[], int len);

int main(){
  int a[5] = {1,2,3,4,5};

  int sum_a = summation(a, 5);
  
  int b[5] = {5,4,3,2,1};
  int sum_b = summation(b, 5);

  if ((sum_a == 15) && (sum_b == 15) && (a[0] == 2) && (b[0] == 4)) {
     cout <<"CORRECT" << endl;
  }

  return 0;
}

int summation(int data[], int len) {
  int sum = 0;
  for (int i = 0; i < 5; i++){
      sum += data[i];
      if(i != 0) {
        data[i-1] = data[i];
      }
  } 
  data[4] = sum;
  return sum;
}