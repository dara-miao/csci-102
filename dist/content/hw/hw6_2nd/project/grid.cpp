#include <iostream>
using namespace std;

int main()
{
  int m, n;
  cin >> m >> n;   // rows then columns

  // A grid with 0 rows or 0 columns produces no output
  if (m == 0 || n == 0) {
    return 0;
  }

  // Print one border line plus one cell line for each row
  for (int r = 0; r < m; r++) {

    // Border line: "|--" once per column, then a closing "|"
    for (int c = 0; c < n; c++) {
      cout << "|--";
    }
    cout << "|" << endl;

    // Cell line: "|  " once per column, then a closing "|"
    for (int c = 0; c < n; c++) {
      cout << "|  ";
    }
    cout << "|" << endl;
  }

  // Final border line that closes the bottom of the grid
  for (int c = 0; c < n; c++) {
    cout << "|--";
  }
  cout << "|" << endl;

  return 0;
}