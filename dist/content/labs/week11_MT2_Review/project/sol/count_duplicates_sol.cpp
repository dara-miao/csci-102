/*
    Given a positive number n, n integers, then an integer m,
    print out how many times m appears in the array.

    You may assume that n <= 100. 

    Example Input:
    10
    1 2 3 3 1 1 0 2 6 7
    1

    Example Output:
    3 // Because 1 appears 3 times

*/

#include <iostream>

using namespace std;

int main() {

    int data[100];
    int n, m;

    // Cin inputs
    cin >> n;
    for(int i = 0; i < n; ++i) {
        cin >> data[i];
    }
    cin >> m;

    // Count number of occurances of m
    int counts = 0;
    for(int i = 0; i < n; ++i) {
        if(data[i] == m) {
            ++counts;
        }
    }

    cout << counts << endl;

    return 0;
}