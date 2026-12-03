#include <iostream>
using namespace std;

int main()
{
  int data[8];

  int y = 1;
  data[0] = y;
  cout << data[0] << " ";
  for(int i=1; i < 8; i++){
    y += 2;
    data[i] = data[i-1] + y;
    cout << data[i] << " ";
  }
  cout << endl;

  int s = 0;
  for(int i=0; i < 5; i++){
    s += (data[i] + data[i+1])/2;
  }
  cout << s << endl;
  return 0;
}