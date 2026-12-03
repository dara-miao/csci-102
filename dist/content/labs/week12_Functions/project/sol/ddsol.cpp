#include<iostream>
#include<string>

using namespace std;

// Add prototypes
bool areValid(int order1, int order2, int order3);
void printOrder(string name, int order);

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
  // What would that function return?

  // Look at the duplication of code below. How could you convert a portion 
  // of this to a function? What arguments would it need to take? 
  // What would that function return?
  if(areValid(order[0], order[1], order[2])){
    printOrder(name[2], order[2]);
    printOrder(name[1], order[1]);
    printOrder(name[0], order[0]);
  }

  return 0;
}

bool areValid(int order1, int order2, int order3)
{
  bool valid = true;
  if(order1 <= 0 || order2 <= 0 || order3 <= 0 || 
     order1 > 5 || order2 > 5 || order3 > 5){
    valid = false;
    cout << "Invalid orders" << endl;
  }
  return valid;
}

void printOrder(string name, int order) {
    string orderString;
    if (order == 1 ) { orderString = "Hamburger"; }
    else if (order == 2) { orderString = "Hot Dog"; }
    else if (order == 3) { orderString = "Chili Cheese Fries"; }
    else if (order == 4) { orderString = "Veggie Wrap"; }
    else if (order == 5) { orderString = "Soda"; }
    else { orderString = "N/A";  }

    cout << name << " " << orderString << endl;
}
