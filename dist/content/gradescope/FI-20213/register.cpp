#include <iostream>
#include <string>
// No other #includes are allowed
using namespace std;

// -- DO NOT ALTER --
// Function prototypes
void printIds(int arr[], int len, string label);

int main()
{
    int upper[100], soph[100], frosh[100]; // 3 arrays
    // ----- Your code below ----- 











    // Only fill in the arguments to these 3 calls
    // to print the results
    // Do NOT alter anything else or add other code
    printIds(/* Add appropriate arguments */ );
    printIds(/* Add appropriate arguments */ );
    printIds(/* Add appropriate arguments */ );

    return 0;
}

// -- DO NOT ALTER --
// Provided function for you to use in main
void printIds(int arr[], int len, string label){
    cout << label << " ordering: ";
    for(int i = 0; i < len; i++){
        cout << arr[i] << " ";
    }
    cout << endl;
}
