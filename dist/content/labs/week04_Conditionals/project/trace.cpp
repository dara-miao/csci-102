#include <iostream>
#include <cmath>
using namespace std;
int main() 
{
    int i;
    char color = 'r'; 
    cin >> i;

    if (i % 5 != 0) 
    {
        i++;
        color = 'b';
    }
    if (i % 5 == 0) 
    {
        i -= 2;
    } 
    else if (i % 4 == 0) 
    {
        i++;
        // Note: || means OR ... if either condition is true
        //  the code in the if statement will execute
        if ((color == 'r') || (i == 9)) 
        {
            color='c';
        }
    }
    else 
    {
        i += 5;
        color='g';
    }
    return 0;
}