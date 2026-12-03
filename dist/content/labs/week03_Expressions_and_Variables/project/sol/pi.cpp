#include <iostream>
#include <cmath> //this imports a number of things beyond "pow".  
                 // For example, it imports a constant called "M_PI"...
using namespace std;

int main()
{
  double area;
  // Declare more variables
  // Read in the degrees and radius (without a prompt)
  // Compute the area of the piece of pie
  int degrees;
  double r;
  cin >> degrees >> r;

  area = degrees/360.0 * M_PI * r * r;

  // Output
  cout <<"area: " << area <<endl;

  return 0;
}

