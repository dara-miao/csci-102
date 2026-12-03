#include <iostream>
using namespace std;

// Find and move the maximum element to the
// end of the array, moving the element that
// WAS at the end to the location the maximum
// element used to occupy.

/*  Add a prototype for max_to_end() */


int main(){
  int vals[100];
  int n;
  cin >> n;
  // Read in the array data
  for(int i=0; i < n; i++){
    cin >> vals[i];
  }

  // At first call your function once and 
  // use the "Compile and Run" to see if it works.
  // Only, then, consider how you can call it multiple
  // times to completely sort the array contents in
  // ascending order.
  

  // Output the data
  for(int i=0; i < n; i++){
    cout << vals[i] << " ";
  }
  cout << endl;
  return 0;
}

/*  Define max_to_end() */
