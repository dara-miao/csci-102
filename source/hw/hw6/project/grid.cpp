#include <iostream>
using namespace std;

int main() {
    int m = 0;  // number of rows
    int n = 0;  // number of columns

    // Read the grid dimensions (no prompt, per the checker's requirements)
    cin >> m >> n;

    // A grid with 0 rows or 0 columns produces no output
    if (m > 0 && n > 0) {
        // Print each row: a horizontal border line followed by a cell line
        for (int r = 0; r < m; r++) {
            // Horizontal border line: |--|--|...|
            for (int c = 0; c < n; c++) {
                cout << "|--";
            }
            cout << "|" << endl;

            // Cell line: |  |  |...|
            for (int c = 0; c < n; c++) {
                cout << "|  ";
            }
            cout << "|" << endl;
        }

        // Closing horizontal border line after the last row
        for (int c = 0; c < n; c++) {
            cout << "|--";
        }
        cout << "|" << endl;
    }

    return 0;
}