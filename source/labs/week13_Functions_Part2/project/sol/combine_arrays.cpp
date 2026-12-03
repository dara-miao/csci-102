#include <iostream>
using namespace std;



int combine(const int x[], char y[], const int z[], int size);
void flipOperator(char y[], int y_ix); // flip * <-> / and + <-> -
void rotate1Left(char y[], int size);   // rotate the symbols one to the left
void rotate1Right(char y[], int size);  // rotate the symbols one to the right

int main(){

  const int arr_size = 5;
  const int x[5] = { 1,   2,   3,   4,   5};     
  char y[5] =      {'/', '+', '-', '-', '*'};
  const int z[5] = { 5,   3,   4,   2,   1};
  // ie. (1 / 5) + (2 + 3) + (3 - 4) + (4 - 2) + (5 * 1)
  
  // Make function calls here before calling combine to lead
  // to the largest result

  flipOperator(y, 0);
  flipOperator(y, 2);
  flipOperator(y, 3);
  rotate1Left(y, 5);
  rotate1Left(y, 5);

  cout << combine(x, y, z, arr_size) << endl;
  return 0;

}

void flipOperator(char y[], int y_ix) {
  if(y[y_ix] == '-') {
    y[y_ix] = '+';
  } else if( y[y_ix] == '+') {
    y[y_ix] = '-';  
  } else if( y[y_ix] == '*') {
    y[y_ix] = '/';  
  } else if( y[y_ix] == '/') {
    y[y_ix] = '*';  
  }
}


void rotate1Left(char y[], int size) {
  // Add your code here.
  char temp = y[0];
  for (int i = 0; i < size-1; i++){
      y[i] = y[i+1];
  }
  y[size-1] = temp;
}
/*
void rotate1Right(char y[], int size){
  // Add your code here
  char temp = y[size-1];
  for (int i = size-1; i > 0; i--){
      y[i] = y[i-1];
  }
  y[0] = temp;
}
*/

int combine(const int x[], char y[], const int z[], int size){
  int result = 0;
  for (int i = 0; i < size; i++){
    cout << x[i] << " " << y[i] << " " << z[i] << endl;
  }

  for (int x_ctr = 0; x_ctr < size; x_ctr++){
       if (y[x_ctr] == '-') {
          result += (x[x_ctr] - z[x_ctr]);
       } else if (y[x_ctr] == '+'){
          result += (x[x_ctr] + z[x_ctr]);
       } else if (y[x_ctr] == '*') {
        result += (x[x_ctr] * z[x_ctr]);
       } else {
        result += (x[x_ctr] / z[x_ctr]);
       }
  }
  
  return result;
  
}