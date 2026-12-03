// diff1.cpp
//
// Name: dara miao
// E-mail: dmiao@usc.edu
// ------------------------------------------------------

// Add your code below

#include <iostream>
#include <cmath>
using namespace std;

int main()
{
    int num = 0;
    double prev, curr;

    cin >> prev;

    if (prev != 0)
    {
        cin >> curr;

        // Keep going until the user enters 0
        while (curr != 0)
        {
            // Selection + Reduction: count pairs that differ by at most 1
            if (fabs(curr - prev) <= 1)
            {
                num++;
            }

            // Moving window: slide forward by one value
            prev = curr;
            cin >> curr;
        }
    }

    //Output the solution in the following format
    //cout << "There are " << num << " consecutive values that differ by one" << endl;
    cout << "There are " << num << " consecutive values that differ by one" << endl;

    return 0;
}
