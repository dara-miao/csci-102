// Program to convert months to years
#include <iostream>

using namespace std;

int main(){

  int months;
  double years;

  cout << "Please enter a number of months: ";
  cin >> months;

  years = months / 12;

  cout << months << " months is " << years << " years." << endl;

  return 0;

}