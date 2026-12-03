#include <iostream>
using namespace std;

int main()
{
  int counts[19] = {0}; // index 0..18 maps to values -9..9
  int outOfRange = 0;
  int n;

  cin >> n;
  // 100 and -100 are the sentinels and are not counted
  while (n != 100 && n != -100) {
    if (n >= -9 && n <= 9) {
      counts[n + 9]++; // random access: value -9 lands at index 0
    } else {
      outOfRange++;
    }
    cin >> n;
  }

  for (int i = 0; i < 19; i++) {
    cout << (i - 9) << ": " << counts[i] << endl;
  }
  cout << "Out Of Range: " << outOfRange << endl;
  return 0;
}