#include <iostream>
#include <cstdlib>
#include <ctime>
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

  // first check - is age an even number?
  total_questions++;
  if(secret_age%2 == 0){

    // second check - is age a perfect square?
    total_questions++;
    if( floor(sqrt(secret_age)) == sqrt(secret_age) ){
      guessed_age = 4;

    }else{
      guessed_age = 6;
    }

  }else{
    guessed_age = 3;
  }

  cout << "Secret age was: " << secret_age << endl;
  cout << "Guessed age was: " << guessed_age << " after " << total_questions << " questions" << endl;

  return 0;

}

// Ignore this but do not change it
int random_age()
{
  srand(time(0));
  int ages[] = {3, 4, 6};
  return ages[rand()%(sizeof(ages)/sizeof(int))];
}