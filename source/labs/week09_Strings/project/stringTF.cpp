#include <iostream>
#include <string>
using namespace std;

int main()
{
  string hi = "hello ";
  char cs[] = {'c', 's', '\0'};
  
  // ======== A ============
  cout << hi << cs << endl;
  // ======== A ============
  
  cin >> cs;
  cin >> hi;
  
  // ======== B ============
  cout << hi << cs << endl;
  // ======== B ============
  
  hi = "hell";
  hi += "o";
  hi += " csci102\n";
  
  // ======== C ============
  cout << hi << endl;
  // ======== C ============
  
  hi.substr(10);
  
  // ======== D ============
  cout << hi << endl;
  // ======== D ============
  
  hi = "hello csci102\n";  
  hi = hi.substr(0, 10);
  
  // ======== E ============
  if(hi < "hi")
    { cout << "traveler" << endl; }
  if (hi == "hello csci")
    { cout << "trojans" << endl; }
  if (hi.size() == 10)
    { cout << "fall-break!" << endl; }
  // ======== E ============
   
  
}
