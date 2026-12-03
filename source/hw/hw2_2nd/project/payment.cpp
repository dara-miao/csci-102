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

    double amount, rate, payment, years, payment_count, monthly_rate;
    // -- 
    cout << "Enter the amount, rate as a percentage (e.g. 3.25), and number of years\n"; 
    cout << "separated by spaces: " << endl;

    // ---------------- Add code here -------------------- 
    // -- Receive input and compute the monthly payment --

    cin >> amount >> rate >> years;
    monthly_rate = rate / 100 / 12;
    payment_count=years*12;
    payment = monthly_rate*amount/(1-pow(1+monthly_rate,-(payment_count)));

    // ---------------- Add code here ------------------ 
    // Print out the answer as a double, all by itself 
    // (no text) followed by a newline
    // Ex.  cout << payment << endl;

    cout << fixed << setprecision(2) << payment << endl;

    return 0;
}
