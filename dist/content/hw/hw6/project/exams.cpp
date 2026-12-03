#include <iostream>
using namespace std;

int main() {
    // Variable declaration 
    int n = 0;

    // Declare arrays and variables below (but no more than 10 non-array integers)

    int counts[11] = {0}; // Array to store counts for 0-9, 10-19, ..., 100
    int score = 0;
    int i = 0;            // outer loop counter
    int j = 0;            // inner loop counter
    int unique = 1;       // 1 while all non-empty counts are unique, 0 once a repeat is found

    // Read in the inputs and perform whatever processing you need 
    cin >> n;
    for (i = 0; i < n; i++) {
        cin >> score;
        counts[score / 10]++;   // integer division picks the decade; 100 lands in index 10
    }

    // Output the Histogram line of output as required
    cout << "Histogram" << endl;

    // Print one line per non-empty decade, in ascending order
    for (i = 0; i < 11; i++) {
        if (counts[i] > 0) {
            cout << i * 10 << "s : " << counts[i] << endl;
        }
    }

    // Check whether all non-empty counts are unique by comparing each pair
    for (i = 0; i < 11; i++) {
        if (counts[i] > 0) {
            for (j = i + 1; j < 11; j++) {
                if (counts[j] == counts[i]) {
                    unique = 0;
                }
            }
        }
    }

    // Final yes/no line
    if (unique == 1) {
        cout << "yes" << endl;
    } else {
        cout << "no" << endl;
    }

    return 0;
}