/*
Your classmate J has joined the USC Esports team (https://www.usctrojanesports.com) and is tasked with performing data analytics on
the teams past scores.

Rather than perform the analysis manually, J channels their inner CSCI 102 skills.

Given a score (a positive integer less than 1 Billion), print out the number of millions, thousands, and ones.

Example 1:
input: 451278390

Output 1
451 million
278 thousand
390 ones

Example 2:
32768

Output 2:
0 million // Explanation 32768 has leading implicit 0's, 0032768
32 thousand
768 ones
*/

#include <iostream>
using namespace std;

int main()
{
    cout << "Enter a positive integer less than 1 billion: " << endl;
    int score;
    cin >> score;

    int ones = score % 1000;
    int thousands = (score / 1000) % 1000;
    int millions = score / 1000000;

    cout << millions << " million" << endl;
    cout << thousands << " thousand" << endl;
    cout << ones << " ones" << endl;
    return 0;
}