#include <iostream>

using namespace std;

/* fill in type */ // unique(int x[], int y[]);
void unique(int x[], int y[]);
int main(){
   int x[5];
   int y[5];

   for(int i = 0; i < 5; i++){
       cin >> x[i];
   }

   for(int i = 0; i < 5; i++){
        cin >> y[i];
   }

   unique(x, y);

   return 0;

}

void unique(int x[], int y[]) {
  int dupes[5] = {0,0,0,0,0};
  int num_dupes = 0;
  for(int i = 0; i < 5; i++){
    for(int j = 0; j < 5; j++){
       if (x[i] == y[j]) {
          dupes[num_dupes] = y[j];
          num_dupes++;
       }
    }
  }

  if (num_dupes > 0) {
    cout << "Not unique" << endl;
    for (int i = 0; i < num_dupes; i++){
      cout << dupes[i] << " ";
    } 
    cout << endl;
  } else {
    cout << "Unique" << endl;
  }
   
}