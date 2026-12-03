// Name: dara miao
// Email: dmiao@usc.edu
// CS 102 minmax.cpp
//
#include <iostream>

using namespace std;

int main()
{
    int numberOfInts = 0;
    cin >> numberOfInts;

    int min1 = 100;
    int min2 = 100;
    int max1 = -1;
    int max2 = -1;

    for (int i=0; i<numberOfInts; i++)
    {
      int x; 
      cin >> x;
       if (x < min1)
        {
            min2 = min1;
            min1 = x;
        }
        else if (x < min2)
        {
            min2 = x;
        }

        if (x > max1)
        {
            max2 = max1;
            max1 = x;
        }
        else if (x > max2)
        {
            max2 = x;
        }
    }

    cout << min1 << endl;
    cout << min2 << endl;
    cout << max2 << endl;
    cout << max1 << endl;

    return 0;

    }
