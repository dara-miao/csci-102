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

  if(secret_age%2 == 0){
    total_questions++;

    if( floor(log2(secret_age)) == log2(secret_age) ){
      total_questions++;

      if( floor(sqrt(secret_age)) == sqrt(secret_age) ){
        total_questions++;
        guessed_age = 64;

      }else{
        total_questions++;
        guessed_age = 8;
      }

    }else{
      total_questions++;
      guessed_age = 6;
    }

  }else{
    total_questions++;

    if(secret_age%7 == 0){
      total_questions++;

      if(floor(sqrt(secret_age)) == sqrt(secret_age) ){
        total_questions++;
        guessed_age = 49;

      }else{
        total_questions++;
        guessed_age = 7;
      }

    }else{
      total_questions++;
      guessed_age = 11;   
    }
    
  }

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