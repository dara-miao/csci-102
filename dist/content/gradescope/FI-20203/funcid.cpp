#include <iostream>
#include <iomanip>
using namespace std;

void sr(int dat[], int s, int e, int v, int d);
void sp(int d[], int n);
void pr(int d[], int n, int w, char c);

void sr(int dat[], int s, int e, int v, int d)
{
    for(int i=s; i != e; i++){
        dat[i] = v;
        v+=d;
    }
}

void sp(int d[], int n)
{
    for(int i=0; i < n-1; i+=2)
    {
        int t = d[i];
        d[i] = d[i+1];
        d[i+1] = t;
    }
}

void pr(int d[], int n, int w, char c)
{   // reminder: setw(2) ensures all numbers printed take 2 spaces for pretty output
    for(int i=0; i < n; i++){
        if(i % w == w-1){
            cout << setw(2) << d[i]  << " " << c << " ";
        }
        else {
            cout << setw(2) << d[i]  << ' ';
        }
    }
    cout << endl;
}

int main()
{
    int vals[20];
     /* your code here - only calls to the above functions */





    return 0;
}
