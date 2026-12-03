#include <iostream>
using namespace std;
double withdraw(double balance, double amount);
double deposit(double balance, double amount);
bool isOverdrawn(double balance);

int main()
{
    double balance = 100.0;
  
    // deposit two paychecks and try to withdraw 
    balance = deposit(balance, 500.0);
    if ( !isOverdrawn(withdraw(deposit(balance, 700.0), 400.0)) )
    {
         balance = withdraw(deposit(balance, 700.0), 400.0); 
    }
    return 0;
}
double withdraw(double balance, double amount) {
    balance -= amount;
    return balance;
}
double deposit(double balance, double amount) {
    balance += amount;
    return balance;
}
bool isOverdrawn(double balance) {
    return balance < 0.0;
}
