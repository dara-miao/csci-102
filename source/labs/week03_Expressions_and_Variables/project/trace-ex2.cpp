#include <iostream>
#include <cmath>
using namespace std;

int main()
{
    int games = 16;
    int tixMonday = 100;
    games++;
    int tixTuesday = tixMonday % 75;
    games++;
    
    int lateTuesday = games / 3 - 1;
    tixTuesday += lateTuesday;
    
    double priceMonday = 45.5;
    double priceTuesday =  80.0;
    
    double avgTixSold = tixMonday + tixTuesday / 2.0;
    
    cout << "Max revenue: " 
         << max(tixMonday * priceMonday, 
                tixTuesday * priceTuesday) 
         << endl;
    
    cout << "Floor average tickets sold: " 
         << floor(avgTixSold) << endl;
    
    cout << "Int average tickets sold: " 
         << (int) avgTixSold << endl;
    
    return 0;
}