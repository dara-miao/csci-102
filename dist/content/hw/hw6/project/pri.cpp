#include <iostream>
using namespace std;

// Quit when all requests in a given round are false.
int main()
{
    bool requests[100]; // requests
    int priority[100];  // priority
    int n;
    cout << "Enter the number of requestors (1-100): " << endl;
    cin >> n;

    // Add the remainder of your code below.  

    // Initialize priority order: person 0 has the highest priority, person n-1 the lowest
    for (int i = 0; i < n; i++) {
        priority[i] = i;
    }

    bool anyRequest = true;  // stays true until a round has no requests

    // Process rounds until a round with all 0 requests is entered
    while (anyRequest) {
        // Read this round's requests and note whether anyone is requesting
        anyRequest = false;
        for (int i = 0; i < n; i++) {
            cin >> requests[i];
            if (requests[i]) {
                anyRequest = true;
            }
        }

        // Only select someone if at least one person requested
        if (anyRequest) {
            // Selection: scan the priority array from highest to lowest priority
            // and stop at the first person who is requesting
            int pos = 0;
            while (!requests[priority[pos]]) {
                pos++;
            }
            int selected = priority[pos];

            cout << "Person " << selected << " selected." << endl;

            // Rotate: shift everyone after the selected person up one spot,
            // then place the selected person at the end (lowest priority)
            for (int k = pos; k < n - 1; k++) {
                priority[k] = priority[k + 1];
            }
            priority[n - 1] = selected;
        }
    }

    return 0;
}