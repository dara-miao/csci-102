/*
Your classmate M just joined the Child Learning and Development (CHILD) Lab at USC (https://dornsife.usc.edu/childlab/) and has become very interested in the field of 
Child Language Acquisition (learning how babies learn how to talk)! To help automate their data collection, M needs to go through
transcripts of child speech.

However, some of the transcripts have errors. Rather than going through each transcript manually, M wants to write a program that checks
whether the transcript has a mistake.

A transcript of type `string` is correct if it contains only the letter capital A to capital D. Transcripts are guaranteed to have one or more characters.

Examples of correct words:
BAB
DAB
DADADA
CAD

Examples of incorrect words:
BAb
RAD
DADADAP

Write a program which when given a string as an input prints out "correct!" if the transcript is correct or "incorrect :(" if the string is incorrect.
*/

#include <iostream>
#include <string>
using namespace std;

int main(){
    cout << "Please enter a transcript: " << endl;
    string transcript;
    bool allCorrect = true;

    cin >> transcript;

    for (int i = 0; i < transcript.size(); i++){
        if (! ('A' <= transcript[i] && transcript[i] <= 'D')){
            allCorrect = false;
            break; // optional but recommended
        }
    }

    if (allCorrect){
        cout << "correct!" << endl;
    } else {
        cout << "incorrect :(" << endl;
    }
    return 0;
}