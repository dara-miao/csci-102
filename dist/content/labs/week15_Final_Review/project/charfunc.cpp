#include <iostream>
using namespace std;

// Prototypes
void f1(char t[], char c);
bool f2(char w[], int n, char c);
string f3(string m);
int f4(char t[]);
string f5(char x[]);


int main()
{
  string finalstr;
  char instr[50];
  cin >> instr;

  // Add your code here. You can declare new variables,
  // and use the `=` assignment, but beyond that, 
  // you may only call the functions provided.


  cout << finalstr << endl;
  return 0;
}


void f1(char t[], char c)
{
  int i = 0;
  while(t[i] != '\0') {
    if(t[i] >= 'A' && t[i] <= 'Z' ) {
      t[i] = c;
    }
    i++;
  }
}

bool f2(char w[], int n, char c)
{ 
  bool x = false;
  for(int i=0; w[i] != '\0'; i++){
    if( !x && i < n && w[i] == c) {
      x = true;
    }
    if(x) {
      w[i] = w[i+1];
    }
  }
  return x;
}

string f3(string m) 
{
  string z;
  for(unsigned int i=0; i < m.size(); i++) {
    if(m[i] != '_'){
      z += m[i];
    }
  }
  return z;
}  

int  f4(char t[]) {
  int i = 0;
  while(t[i] != '\0'){
    i++;
  }
  for(int k = 0; k < i/2; k++){
    char z = t[k];
    t[k] = t[i-k-1];
    t[i-k-1] = z;
  }
  return i;
}

string f5(char x[])
{
  string y = x;
  return y.substr(0, y.size()/2);
}


