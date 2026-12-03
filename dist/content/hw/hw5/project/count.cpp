#include <iostream>
using namespace std;

int main()
{
  int counts[19] = {0};   // counts[k] holds occurrences of the value k - 9 (so -9..9 maps to 0..18)
  int outOfRange = 0;     // numbers entered outside -9..9
  int num;

  // Random access: each input value is used to compute the index to update
  cin >> num;
  while (num != 100 && num != -100) {
    if (num >= -9 && num <= 9) {
      counts[num + 9]++;
    } else {
      outOfRange++;
    }
    cin >> num;
  }

  // Print the statistics from -9 to 9, one per line
  for (int i = -9; i <= 9; i++) {
    cout << i << ": " << counts[i + 9] << endl;
  }
  cout << "Out Of Range: " << outOfRange << endl;

  return 0;
}