#include<iostream>
#include<string>

using namespace std;

// Add prototypes
void printLetter(string name, int id);
void getAndCheckName(string name[], int i);

int main()
{

  string name[5];

  getAndCheckName(name, 0);
  getAndCheckName(name, 1);
  getAndCheckName(name, 2);
  getAndCheckName(name, 3);
  getAndCheckName(name, 4);
  printLetter("Alice", 11111111);
  printLetter("Jill", 22222222);
  printLetter("Tommy", 33333333);
  printLetter("Marci", 44444444);
  printLetter("Bryan", 55555555);
  return 0;
}

void printLetter(string name, int id){
  cout << "Dear " << name << "," << endl;
  cout << endl;
  cout << "Congratulations. We would like to inform you that you have been accepted." << endl;
  cout << endl;
  cout << "Your ID number will be " << id << "." << endl;
  cout << endl;
  cout << "Sincerely," << endl;
  cout << "USC" << endl;
}

void getAndCheckName(string name[], int i){
  cout << "What is your name?" << endl;
  cin >> name[i];

  if(name[i] != "Alice" && 
     name[i] != "Jill" && 
     name[i] != "Tommy" && 
     name[i] != "Marci" && 
     name[i] != "Bryan"){
    cout << "Your application is still being processed and results are not yet available" << endl;
  }

}