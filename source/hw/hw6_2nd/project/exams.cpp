#include <iostream>
using namespace std;

int main() {
    // Variable declaration 
    int n = 0;

    // Declare arrays and variables below (but no more than 10 non-array integers)

    int counts[11] = {0}; // Array to store counts for 0-9, 10-19, ..., 100
    int score = 0;
    int i = 0;            // loop counter
    int j = 0;            // second loop counter for comparing pairs
    int unique = 1;       // stays 1 unless two non-empty decades share a count

    // Read in the inputs and perform whatever processing you need 
    cin >> n;

    // Read each score and add 1 to its decade slot (score / 10 gives the index)
    for (i = 0; i < n; i++) {
        cin >> score;
        counts[score / 10]++;
    }

    // Output the Histogram line of output as required
    cout << "Histogram" << endl;

    // Perform any other computation and the desired output below

    // Print each decade that has at least one score, in ascending order
    for (i = 0; i < 11; i++) {
        if (counts[i] > 0) {
            cout << i * 10 << "s : " << counts[i] << endl;
        }
    }

    // Compare every pair of non-empty decades to look for duplicate counts
    for (i = 0; i < 11; i++) {
        for (j = i + 1; j < 11; j++) {
            if (counts[i] > 0 && counts[j] > 0 && counts[i] == counts[j]) {
                unique = 0;
            }
        }
    }

    // Last line: yes if all non-empty counts were different, otherwise no
    if (unique == 1) {
        cout << "yes" << endl;
    } else {
        cout << "no" << endl;
    }

    return 0;
}