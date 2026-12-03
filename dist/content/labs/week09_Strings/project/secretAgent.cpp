#include <string>
#include <iostream>

using namespace std;

int main()
{
    string key, code, result;
    // Spy agency info
    int shiftAmount; // amount code is shifted by
    int numGarbChars; // number of garbage characters at start of code
   
    //all given by your agency
    cin >> code; // This is the input code
    cin >> shiftAmount;  // Amount to shift each character
    cin >> numGarbChars; // Number of initial characters to drop
    cin >> key;  // This is the true secret code for checking purposes
   
    // Add your code here.





    // Produce the results
    cout << "deciphered code: " << result << endl;
    if (key == result) { 
        cout << "The safe opened!" << endl;
    }
    else {
        cout << "Oh no, BOOM!" << endl;
    }
    return 0;
}