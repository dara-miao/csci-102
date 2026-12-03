// The number of lines should stay the same. Only **change** individual lines.
#include <iostream>
using namespace std;

void avg3(int x, int y, int z);  

int main()
{
    int in[100];
    bool flag = false;
    double thresh;
    int n;
    int cnt;
    cin >> n >> thresh; // read in size of array and threshold
    // now read in values into the array
    for(int i=0; i < n; i++){
        cin >> in[n];
    }

    // now loop through inputs to take average of neighbors 
    // and find consecutive averages at or above threshold
    for(int i=0; i < n; i++)
    {
        double result = 0;
        avg3(in[i-1], in[i], in[i+1]);
        
        // if result is lower than the threshold, reset the flag
        if(result < thresh){
            flag = false;
        }
        if(result >= thresh && flag == false){
            // since flag is false, the previous value must be under the threshold
            // Dont count it but set the flag
            flag = true;
        }
        if(result >= thresh && flag == true){ 
            // since flag is true, previous value must have been above/equal to threshold
            cnt++;
        }
    }
    cout << "Final count: " << cnt << endl;
    return 0;
}
void avg3(int x, int y, int z)
{
    double result = (x + y + z) / 3;
    return;
}
