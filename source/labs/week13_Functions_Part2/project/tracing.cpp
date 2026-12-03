#include <iostream>

using namespace std;

void modify1(char x[], int ix){
   x[ix]++;
}

void modify2(char x[], int ix1, int ix2){
   char temp = x[ix1];
   x[ix1] = x[ix2];
   x[ix2] = temp;
}

int main() {
  char x[5] = "BISC";

  modify1(x,0);
  modify2(x,2,1);
  modify2(x,2,3);

  cout << x << endl;
  return 0;
}
