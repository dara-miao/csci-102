#include <iostream>
#include <string>
using namespace std;

int main() {

   int burgerOrSalad, cheese, kindOfCheese, dressing, drink;
    
   string q1 = "Would you like a 1) burger or 2) a salad?";
   string q2 = "Would you like cheese? 0) No or 1) Yes";
   string q3 = "What kind of cheese 1) Cheddar or 2) Pepper jack?";
   string q4 = "What kind of dressing would you like 0) None, 1) Ranch, 2) Honey Mustard?";
   string q5 = "Would you like a drink? 0) No, 1) Yes";
   
   cout << q1 << endl;
   cin >> burgerOrSalad;
   
   double cost = 0;

   // Add your code here
   if (burgerOrSalad == 1)
   {
      cost += 8.00;                 // burger

      cout << q2 << endl;
      cin >> cheese;

      if (cheese == 1) {
         cout << q3 << endl;
         cin >> kindOfCheese;

         if (kindOfCheese == 1) {
            cost += 0.25;           // cheddar
         }
         else if (kindOfCheese == 2) {
            cost += 0.50;           // pepper jack
         }
      }
   }
   else
   {
      cost += 7.00;                 // salad

      cout << q4 << endl;
      cin >> dressing;

      if (dressing == 1) {
         cost += 0.10;              // ranch
      }
      else if (dressing == 2) {
         cost += 0.15;              // honey mustard
      }
   }

   cout << q5 << endl;
   cin >> drink;

   if (drink == 1) {
      cost += 1.50;                 // drink
   }

   cout << "Total cost of selected meal is " << cost << endl;
   return 0;
}