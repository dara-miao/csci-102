#include <iostream>
#include <iomanip>
#include <string>
using namespace std;

int main() 
{
  int angle;
  string type = "a number";

  cout << "Please enter a number between 0 and 360" << endl;
  cin >> angle;

  if (angle == 0){
    type = "a zero angle";
  }
  else if (angle > 0 && angle < 90){
    type = "an acute angle";
  }
  else if (angle == 90){
    type = "a right angle";
  }
  else if (angle > 90 && angle < 180){
    type = "an obstuse angle";
  }
  else if (angle == 180){
    type = "a straight angle";
  }
  else if (angle > 180 && angle < 360){
    type = "an reflex angle";
  }
  else if (angle == 360){
    type = "a complete angle";
  }
  else {
    cout << "You have entered a number that is not in the of range 0 and 360";
    return 0;
  }
  
  cout << angle << " degree is " << type << "." << endl;
  return 0;
}