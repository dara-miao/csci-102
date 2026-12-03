#include<iostream>
#include<string>

using namespace std;

// Add prototypes

int main()
{

  string name[5];

  cout << "What is your name?" << endl;
  cin >> name[0];
  if(name[0] != "Alice" && name[0] != "Jill" && name[0] != "Tommy" && name[0] != "Marci" && name[0] != "Bryan"){
    cout << "Your application is still being processed and results are not yet available" << endl;
  }

  cout << "What is your name?" << endl;
  cin >> name[1];
  if(name[1] != "Alice" && name[1] != "Jill" && name[1] != "Tommy" && name[1] != "Marci" && name[1] != "Bryan"){
    cout << "Your application is still being processed and results are not yet available" << endl;
  }

  cout << "What is your name?" << endl;
  cin >> name[2];
  if(name[2] != "Alice" && name[2] != "Jill" && name[2] != "Tommy" && name[2] != "Marci" && name[2] != "Bryan"){
    cout << "Your application is still being processed and results are not yet available" << endl;
  }

  cout << "What is your name?" << endl;
  cin >> name[3];
  if(name[3] != "Alice" && name[3] != "Jill" && name[3] != "Tommy" && name[3] != "Marci" && name[3] != "Bryan"){
    cout << "Your application is still being processed and results are not yet available" << endl;
  }

  cout << "What is your name?" << endl;
  cin >> name[4];
  if(name[4] != "Alice" && name[4] != "Jill" && name[4] != "Tommy" && name[4] != "Marci" && name[4] != "Bryan"){
    cout << "Your application is still being processed and results are not yet available" << endl;
  }

  cout << "Dear Alice," << endl;
  cout << endl;
  cout << "Congratulations. We would like to inform you that you have been accepted." << endl;
  cout << endl;
  cout << "Your ID number will be 11111111." << endl;
  cout << endl;
  cout << "Sincerely," << endl;
  cout << "USC" << endl;

  cout << "Dear Jill," << endl;
  cout << endl;
  cout << "Congratulations. We would like to inform you that you have been accepted." << endl;
  cout << endl;
  cout << "Your ID number will be 22222222." << endl;
  cout << endl;
  cout << "Sincerely," << endl;
  cout << "USC" << endl;

  cout << "Dear Tommy," << endl;
  cout << endl;
  cout << "Congratulations. We would like to inform you that you have been accepted." << endl;
  cout << endl;
  cout << "Your ID number will be 33333333." << endl;
  cout << endl;
  cout << "Sincerely," << endl;
  cout << "USC" << endl;

  cout << "Dear Marci," << endl;
  cout << endl;
  cout << "Congratulations. We would like to inform you that you have been accepted." << endl;
  cout << endl;
  cout << "Your ID number will be 44444444." << endl;
  cout << endl;
  cout << "Sincerely," << endl;
  cout << "USC" << endl;

  cout << "Dear Bryan," << endl;
  cout << endl;
  cout << "Congratulations. We would like to inform you that you have been accepted." << endl;
  cout << endl;
  cout << "Your ID number will be 55555555." << endl;
  cout << endl;
  cout << "Sincerely," << endl;
  cout << "USC" << endl;
  return 0;
}