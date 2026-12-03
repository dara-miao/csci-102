#include <iostream>
using namespace std;

int main()
{
  int n;
  cin >> n;

  int order[100];   // order[0] is the highest priority person, order[n-1] the lowest
  int req[100];     // req[i] is 1 if person i is requesting this round

  // Initial priority: person 0 first, then 1, 2, ..., n-1
  for (int i = 0; i < n; i++) {
    order[i] = i;
  }

  // Keep running rounds until a round has no requests
  while (true) {

    // Read this round's requests and note whether anyone asked
    bool anyRequest = false;
    for (int i = 0; i < n; i++) {
      cin >> req[i];
      if (req[i] == 1) {
        anyRequest = true;
      }
    }

    // Everyone entered 0, so quit with no output
    if (!anyRequest) {
      break;
    }

    // Find the first requesting person in priority order
    int pos = 0;
    while (req[order[pos]] == 0) {
      pos++;
    }
    int winner = order[pos];

    cout << "Person " << winner << " selected." << endl;

    // Shift everyone after the winner left one spot
    for (int k = pos; k < n - 1; k++) {
      order[k] = order[k + 1];
    }

    // Winner now has the lowest priority
    order[n - 1] = winner;
  }

  return 0;
}