#include <iostream>
#include <string>
// No additional #includes are allowed
using namespace std;

// Returns just the dorm room portion of the string
//   Example 1: if fullStr = "Anita-PKS451", return "PKS451"
//   Example 2: if fullStr = "Lincoln-CRC243", return "CRC243"
// recall .substr(i) will return the substring from index i 
//   until the end of the string
string getDorm(string fullStr)
{
    // Add any code you deem necessary below

    return fullStr.substr( /* -- FILL ME IN -- */  );
}
int main()
{
    string names[100];
    int n;
    cin >> n;
    // Read in the words    
    for(int i=0; i < n; i++){
        cin >> names[i];
    }

    // ----- Your Code Here -------






    // Print results -- Do not modify code below this point 
    cout << "Results: " << endl;  
    for(int i=0; i < n; i++){
        cout << names[i] << endl;
    }
    return 0;
}