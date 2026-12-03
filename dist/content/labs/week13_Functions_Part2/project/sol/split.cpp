#include <iostream>
using namespace std;

// Split should scan through the input data array
// and split the data into the first and second arrays
// by alternating: one element to first, the next to second,
// then again to first, second, first, second, ...
void split(int data[], int n, int f[], int s[] );


int main(){
  int vals[100], first[50], second[50];
  int input_val, n = 0;
  cin >> input_val;
  // Read in the array data
  while(n < 100 && input_val != 0){
    vals[n] = input_val;
    n++;
    cin >> input_val;
  }

  // Check if n is even and return 1 if so.
  // Do not output any message, just return 1;
  if(n % 2 == 1){
    return 1;
  }
  // If we reach here we know `n` is even. 
  // Call your split() function.
  split(vals, n, first, second);

  // Output the data
  for(int i=0; i < n/2; i++){
    cout << first[i] << " ";
  }
  cout << endl;

  for(int i=0; i < n/2; i++){
    cout << second[i] << " ";
  }
  cout << endl;
  return 0;
}

void split(int data[], int n, int f[], int s[] )
{
  for(int i=0; i < n; i++){
    if(i % 2 == 0){
      f[i/2] = data[i];
    } else {
      s[i/2] = data[i];
    }
  }

  // int out_index = 0;
  // for(int i=0; i < n; i+=2){
  //   f[out_index] = data[i];
  //   s[out_index] = data[i+1];
  //   out_index++;
  // }

}
