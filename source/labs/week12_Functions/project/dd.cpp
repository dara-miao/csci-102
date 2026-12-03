#include<iostream>
#include<string>

using namespace std;

// Add prototypes

int main(){
  string name[3];
  int order[3];
  
  /* Do not try to convert this code to a function */
  for(int i=0; i < 3; i++) {
    cout << "What is your name?" << endl;
    cin >> name[i];
    cout << "What is your order?" << endl;
    cin >> order[i];

  }


  // How could you convert this code to a function that takes 3 input arguments?
  // What would that function return?  Could you even remove the need for
  // the boolean `invalidOrder`?
  bool invalidOrder = false;
  if(order[0] <= 0 || order[1] <= 0 || order[2] <= 0 || 
     order[0] > 5 || order[1] > 5 || order[2] > 5){
    invalidOrder = true;
    cout << "Invalid orders" << endl;
  }

  // Look at the duplication of code below. How could you convert a portion 
  // of this to a function? What arguments would it need to take? 
  // What would that function return?
  if(invalidOrder == false){
    string orderString;
    if (order[2] == 1 ) { orderString = "Hamburger"; }
    else if (order[2] == 2) { orderString = "Hot Dog"; }
    else if (order[2] == 3) { orderString = "Chili Cheese Fries"; }
    else if (order[2] == 4) { orderString = "Veggie Wrap"; }
    else if (order[2] == 5) { orderString = "Soda"; }
    else { orderString = "N/A";  }

    cout << name[2] << " " << orderString << endl;

    if (order[1] == 1 ) { orderString = "Hamburger"; }
    else if (order[1] == 2) { orderString = "Hot Dog"; }
    else if (order[1] == 3) { orderString = "Chili Cheese Fries"; }
    else if (order[1] == 4) { orderString = "Veggie Wrap"; }
    else if (order[1] == 5) { orderString = "Soda"; }
    else { orderString = "N/A";  }

    cout << name[1] << " " << orderString << endl;

    if (order[0] == 1 ) { orderString = "Hamburger"; }
    else if (order[0] == 2) { orderString = "Hot Dog"; }
    else if (order[0] == 3) { orderString = "Chili Cheese Fries"; }
    else if (order[0] == 4) { orderString = "Veggie Wrap"; }
    else if (order[0] == 5) { orderString = "Soda"; }
    else { orderString = "N/A";  }

    cout << name[0] << " " << orderString << endl;
  }


  return 0;
}