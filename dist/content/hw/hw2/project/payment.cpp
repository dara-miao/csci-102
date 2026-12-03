// Name: Dara Miao
// Email: dmiao@usc.edu
//
// Only add code where indicated by the comments.
// Do not modify any other code.

// ---------------- Add code here --------------------
// -- Include any necessary libraries here          --
#include <iostream>
#include <cmath>
#include <iomanip>
using namespace std;

int main() {
    // ---------------- Add code here -------------------- 
    // -- Declare necessary variables here              --
    int loanAmount, years;
    double rate, monthlyRate, payment;
    int n;

    // -- 
    cout << "Enter the amount, rate as a percentage (e.g. 3.25), and number of years\n"; 
    cout << "separated by spaces: " << endl;

    // ---------------- Add code here -------------------- 
    // -- Receive input and compute the monthly payment --
    cin >> loanAmount >> rate >> years;

    monthlyRate = rate / 100.0 / 12.0;
    n = years * 12;

    payment = (loanAmount * monthlyRate) / (1 - pow(1 + monthlyRate, -n));



    // ---------------- Add code here ------------------ 
    // Print out the answer as a double, all by itself 
    // (no text) followed by a newline
    // Ex.  cout << payment << endl;
      cout << fixed << setprecision(2) << payment << endl;


    return 0;
}
