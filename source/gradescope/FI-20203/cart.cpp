#include <iostream>
using namespace std;
int main()
{
    double prod_prices[100]; // product prices
    int cart[100];           // products in cart
    int numItemsInCart = 0;  // number of items in cart
    int numProd;             // number of products
    cin >> numProd;

     
    for(int i=0; i < numProd; i++){  // Read in the product prices array
        cin >> prod_prices[i];
    }

    char cmd = '-';  int prod;
    cin >> cmd;
    while( /* Blank 1 - Fill in condition */ ) {
        cin >> prod;
        if(cmd == /* Blank 2 */ ) {
            cart[numItemsInCart] = prod;
            numItemsInCart += /* Blank 3 */;
        }
        /* Blank 4 */ (cmd == /* Blank 5 */) {
            bool itemRemoved = /* Blank 6 */;
            for(int i = 0; i < numItemsInCart; i++) {
                if(cart[i] == /* Blank 7 */){
                    for(int k=i; k < numItemsInCart-1; k++) {
                        // Shift items up one slot to remove item i
                        
                        /* Blank 8 */;
                    }
                    numItemsInCart += /* Blank 9 */;
                    itemRemoved = /* Blank 10 */;
                    break;  // break from i loop
                }
            }
            if(itemRemoved == false) { cout << "Item was not in cart" << endl; }
        }
        cin >> cmd; 
    }
    double cartCost = 0.0;
    for(int i=0; i < numItemsInCart; i++){
        int p = /* Blank 11 */;
        cartCost += /* Blank 12 */[ p ];
    }
    cout << "Total cost of cart: " << cartCost << endl;
    return 0;
}
