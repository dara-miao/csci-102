// Name: Dara Miao
// Email: dmiao@usc.edu
//
// Only add code between the "Begin Code Here" and 
// "End of your code".  Do not modify any other code.
#include <iostream>
using namespace std;

int main() {
	// Variable declaration
	int inches, yards, feet;
	// Prompt the user for inches
	cout << "Enter the number of inches: " << endl;
	// Receive the number of inches from the keyboard
 	cin >> inches;

	// -------------- Begin code here ------------------ 
	// -- Be sure to compute the correct answers in the
	// --   yards, feet, and inches variables

  yards = inches / 36;
	inches = inches % 36;
	feet = inches / 12;
	inches = inches % 12;
 
     
 
 
	// -------------- End of your code ----------------
 
  	// Print out the answer 
  	cout << "Yards = " << yards  << endl;
  	cout << "Feet = " << feet  << endl;
  	cout << "Inches = " << inches  << endl;
   
	return 0;
}
