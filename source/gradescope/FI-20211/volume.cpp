// find the area of a sphere, cone or cylinder
#include <iostream>
#include <cmath>
using namespace std;

// You can define, alter, or delete the functions prototyped below and
// then define any that you choose to keep/use below.

// Given the specified shape's input letter/code (e.g. 's', 'o', 'y'), 
// get's the radius and/or height input using cin and returns the volume
double getVolume(char shape);

// Prints 1 of the 3 output messages based on the input argument which is the 
// letter/code of the largest volume shape (e.g. 's', 'o', 'y').
// Does not handle the case of a tie which must be handled outside the function.
void printBiggerShape(char shape);

int main()
{
    double pi = M_PI; // you can use this variable where you need PI
    /* write your code for main here */


    return 0;
}

/* Define any functions you want to use below */

