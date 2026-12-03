#include <iostream>
using namespace std;

// Find issue(s) related to this function including its prototype, 
// definition, and call in main() of this function
//  Change this prototype line, if needed
void getInputData(int vals[], int n);

// Do not change this line
int nextRun(int vals[], int n, int start);

int main()
{
    int values[50];
    int n=0, step, max_s = 0, max_len = 0;

    // Fix any issues with this call (update this one line if needed)
    getInputData(values, n);

    // Correct code
    for(int s = 0; s < n; s += step ){
        step = nextRun(values, n, s);
        if( /* Fill me in: Blank 1*/ ){
            max_len = step;
            /* Fill me in: Blank 2 */
        }
    }
    // Find and fix the error in this line
    cout << "Max start: " << max_s << " to end: " << max_s + max_len << endl;
    return 0;
}

// Fix the issue with this function (update any lines necessary)
void getInputData(int vals[], int n)
{
    int temp;
    n = 0;
    cin >> temp;
    while(temp != -1){
        vals[n] = temp;
        n++;
        cin >> temp;
    }
}

// returns the number of consecutive equal values beginning at 'start'
int nextRun(int vals[], int n, int start)
{
    if(start >= n){
        return 0;
    }
    int end = start+1;
    while(end < n){
        if(vals[start] != vals[end]){
            /* Fill me in: Blank 3 */
        }
        /* Fill me in: Blank 4 */
    }
    return end-start;

}
