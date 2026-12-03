// Name: dara miao
// Email: dmiao@usc.edu
// CS 102 minmax.cpp

#include <iostream>

using namespace std;

int main()
{
    int numberOfInts = 0;
    cin >> numberOfInts;

    int smallest = 100;
    int secondSmallest = 100;
    int biggest = -1;
    int secondBiggest = -1;
    int input;

    for (int i = 0; i < numberOfInts; i++)
    {
        cin >> input;

        if (input < smallest)
        {
            secondSmallest = smallest;
            smallest = input;
        }
        else if (input < secondSmallest)
        {
            secondSmallest = input;
        }

        if (input > biggest)
        {
            secondBiggest = biggest;
            biggest = input;
        }
        else if (input > secondBiggest)
        {
            secondBiggest = input;
        }
    }

    cout << smallest << endl;
    cout << secondSmallest << endl;
    cout << secondBiggest << endl;
    cout << biggest << endl;

    return 0;
}