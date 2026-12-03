#include <iostream>
#include <cmath>
using namespace std;
// Ignore this but do not change it
int random_age();

int main()
{
  int secret_age;
  int guessed_age;
  int total_questions = 0;
  secret_age = random_age();

  // write your code below to calculate "guessed_age" 



  cout << "Secret age was: " << secret_age << endl;
  cout << "Guessed age was: " << guessed_age << " after " << total_questions << " questions" << endl;
  
  return 0;
}

// Ignore this but do not change it
int random_age()
{
  srand(time(0));
  int ages[] = {7,8,49,64,6,11};
  return ages[rand()%(sizeof(ages)/sizeof(int))];
}