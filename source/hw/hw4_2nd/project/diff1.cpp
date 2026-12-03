// Name: dara miao
// Email: dmiao@usc.edu
// CS 102 difference.cpp

#include <iostream>
#include <cmath>

using namespace std;

int main()
{
    double previous;
    double current;
    int count = 0;

    cin >> previous;

    if (previous != 0)
    {
        cin >> current;

        while (current != 0)
        {
            if (fabs(current - previous) <= 1)
            {
                count++;
            }

            previous = current;
            cin >> current;
        }
    }

    cout << "There are " << count
         << " consecutive values that differ by one" << endl;

    return 0;
}