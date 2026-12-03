#include <iostream>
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

   if(burgerOrSalad == 1){
      cout << q2 << endl;
      cin >> cheese;

      cost += 8;

      if(cheese == 1){
         cout << q3 << endl;
         cin >> kindOfCheese;
         
         if(kindOfCheese == 1){
            cost += 0.25;
         }else if(kindOfCheese == 2){
            cost += 0.5;
         }
      }
   }else if(burgerOrSalad == 2){
      cout << q4 << endl;
      cin >> dressing;

      cost += 7;
      if(dressing == 1){
         cost += 0.1;
      }else if(dressing == 2){
         cost += 0.15;
      }
   }

   cout << q5 << endl;
   cin >> drink;
   if(drink == 1){
      cost += 1.5;
   }


   cout << "Total cost of selected meal is " << cost << endl;
   return 0;
}
