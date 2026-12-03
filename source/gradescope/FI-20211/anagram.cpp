// Suppose you are given two strings: string s1 = "abcabc", s2 = "zzz";  
// (1 pt.) What string is returned by a call to f1(s1,'c');  _______________?
// (1 pt.) What integer is returned by a call to f2(s2, 'z', true); __________?
#include <iostream>
#include <string>
#include <cctype>
using namespace std;

string f1(string a, char c);
int f2(string g, char c, bool m);
string f3(string x);
void f4(string x);

string f1(string a, char c)
{
    int i = 0;
    while( i != a.size()){
        if(a[i] == c){
            a[i] = '.';
            break; // break immediately
        }
        i++;
    }
    return a;
}

int f2(string g, char c, bool m)
{
    int t = 0;
    if(m){
        for(int i=0; i < g.size(); i++){
            if(g[i] == c){
                t++;
            }
        }
    }
    else {
        for(int i=0; i < g.size(); i++){
            if(g[i] != c){
                t++;
            }
        }
    }
    return t;
}

string f3(string x)
{
    for(int i=0; i < x.size(); i++){
        x[i] = toupper(x[i]);
    }
    return x;
}

void f4(string x)
{
    for(int i=0; i < x.size(); i++){
        x = x.substr(i) + 'A';
    }
}

int main()
{
    string letters, word;
    int n1, n2;
    cin >> letters >> word;

    // Remove the /* */ comments and fill in the blanks below
    // add 1 or more lines of code immediately below that may include 
    // function calls, assignment, and arithmetic
    /* ____________________ */;
    /* ____________________ */; 
    for(int i=0; i < word.size(); i++){
        // Remove the /* */ comments and fill in the blank below
        // add 1 line of code immediately below that may include 
        // function calls, assignment, and/or arithmetic
        /* ____________________ */; 
    }
    // Remove the /* */ comments and fill in the blanks below
    // complete the two lines of code immediately below that may include 
    // function calls, assignment, and/or arithmetic
    n1 = /* ____________________ */;  
    n2 = /* ____________________ */;
    if(n1 == word.size() && n2 == 0){
        cout << "Anagram!" << endl;
    }
    else {
        cout << "Not an anagram!" << endl;
    }
    return 0;
}