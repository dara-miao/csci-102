//Enter necessary libraries and other statement here
#include <iostream>
#include <cmath>

using namespace std;
   
int main()
{
   int a, b, c;

   cout << "Enter coefficients a b c: " << endl;
   cin >> a >> b >> c;
   double des = sqrt(b*b - 4*a*c);
   double r1 = (-b + des) / (2 * a);
   double r2 = (-b - des) / (2 * a);

   cout << "The roots are: " << r1 << " and " << r2 << endl;

   return 0;
}