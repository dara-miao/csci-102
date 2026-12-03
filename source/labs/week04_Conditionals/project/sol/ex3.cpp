// Find the height of an object launched at 
// velocity, v, and angle theta (in degrees)
#include <iostream>
#include <cmath>
#include <iomanip>
using namespace std;

int main() {
  double v, th;
  cin >> v >> th;
  double th_rad = th*M_PI/180.0;
  double numerator = pow(v,2) * pow(sin(th_rad), 2);
  cout << fixed << setprecision(2);
  cout << "h = " << numerator / (2 * 9.8) << endl;

  return 0;
}