//=============================================================================
// Name: Dara Miao
// E-mail: dmiao@usc.edu
// Description: A 5-card draw poker game against a simple bot. You pick which
//   cards to swap, the bot swaps any card that doesn't match another, the
//   better hand wins, and the score is kept across as many rounds as you want.
//
// ------------------------ Test case Inputs ----------------------------------
//  Test 1 input:
//   102
//   2 3 4 0
//   n
//  Test 1 output:
//   Starting hand has A of Diamonds and A of Hearts, then:
//   You have: Three of a Kind
//   Bot has: One Pair
//   You win the round!
//   Final score: You 1 - Bot 0
//
//  Test 2 input:
//   7
//   2 3 5 0
//   y
//   9 1 0
//   n
//  Test 2 output:
//   Round 1: You have: One Pair / Bot has: One Pair / It's a tie!
//   Round 2: (skipping invalid position 9)
//            You have: High Card / Bot has: One Pair / Bot wins the round!
//   Final score: You 0 - Bot 1
//
//=============================================================================

// ------------ Add #includes and other statements here ----------
#include <iostream>
#include <string>
#include <cstdlib>
using namespace std;

// I used AI to teach me to write this code, using it to learn 
// and understand why it chooses the syntax it did.
// Prompt: "I want to write functions to print a 5-card poker hand from card numbers 0-51
// and score it as high card, pair, two pair, three of a kind, full house,
// or four of a kind using nested loops, show me how to efficiently write code for this."

// card values and suits used to print a card number 0-51
string values[13] = {"2", "3", "4", "5", "6", "7", "8", "9", "10",
                     "J", "Q", "K", "A"};
string suits[4] = {"Clubs", "Diamonds", "Hearts", "Spades"};
string handNames[6] = {"High Card", "One Pair", "Two Pair",
                       "Three of a Kind", "Full House", "Four of a Kind"};

// prints the 5 cards of a hand with their positions 1-5
void printHand(int hand[]) {
    for (int i = 0; i < 5; i++) {
        cout << "  " << i + 1 << ": " << values[hand[i] % 13]
             << " of " << suits[hand[i] / 13] << endl;
    }
}

// counts how many cards in the hand share card i's value
int countMatches(int hand[], int i) {
    int count = 0;
    for (int j = 0; j < 5; j++) {
        if (hand[j] % 13 == hand[i] % 13) {
            count++;
        }
    }
    return count;
}

// returns 0-5 matching the handNames array
int scoreHand(int hand[]) {
    int pairs = 0;   // number of cards that are in exactly a pair
    int threes = 0;  // number of cards in a three of a kind
    int fours = 0;   // number of cards in a four of a kind
    for (int i = 0; i < 5; i++) {
        // inner loop: count how many cards match card i's value
        int c = 0;
        for (int j = 0; j < 5; j++) {
            if (hand[j] % 13 == hand[i] % 13) {
                c++;
            }
        }
        // after counting, record what kind of match card i is part of
        if (c == 2) {
            pairs++;
        } else if (c == 3) {
            threes++;
        } else if (c == 4) {
            fours++;
        }
    }
    // each pair gets counted twice (once per card), each triple 3 times
    if (fours > 0) {
        return 5;
    } else if (threes > 0 && pairs > 0) {
        return 4;
    } else if (threes > 0) {
        return 3;
    } else if (pairs == 4) {
        return 2;
    } else if (pairs == 2) {
        return 1;
    }
    return 0;
}

// ------------ Add your main() function below ----------
int main() {
    int seed;
    cout << "Enter a seed number: ";
    cin >> seed;
    srand(seed);  // same seed = same cards every time

    int wins[2] = {0, 0};  // wins[0] = player, wins[1] = bot
    char again = 'y';
    int round = 1;

    while (again == 'y') {
        cout << endl << "===== Round " << round << " =====" << endl;

        // build and shuffle a fresh deck of 0-51
        int deck[52];
        for (int i = 0; i < 52; i++) {
            deck[i] = i;
        }
        for (int i = 51; i > 0; i--) {
            int j = rand() % (i + 1);
            int temp = deck[i];
            deck[i] = deck[j];
            deck[j] = temp;
        }

        // deal 5 cards each, alternating
        int player[5];
        int bot[5];
        int next = 0;  // index of the next card in the deck
        for (int i = 0; i < 5; i++) {
            player[i] = deck[next];
            next++;
            bot[i] = deck[next];
            next++;
        }

        cout << "Your hand:" << endl;
        printHand(player);

        // player picks cards to swap, 0 to stop
        cout << endl << "Type the numbers of the cards you want to replace"
             << " (e.g. 2 3 4), then 0 to finish." << endl;
        cout << "Type just 0 to keep your whole hand: ";
        int pos;
        cin >> pos;
        while (pos != 0) {
            if (pos >= 1 && pos <= 5) {
                player[pos - 1] = deck[next];
                next++;
            } else {
                cout << "  (skipping invalid position " << pos << ")" << endl;
            }
            cin >> pos;
        }

        // bot swaps every card that doesn't match another card
        for (int i = 0; i < 5; i++) {
            if (countMatches(bot, i) == 1) {
                bot[i] = deck[next];
                next++;
            }
        }

        int playerScore = scoreHand(player);
        int botScore = scoreHand(bot);

        cout << endl << "Your final hand:" << endl;
        printHand(player);
        cout << "You have: " << handNames[playerScore] << endl;
        cout << endl << "Bot's final hand:" << endl;
        printHand(bot);
        cout << "Bot has: " << handNames[botScore] << endl << endl;

        if (playerScore > botScore) {
            cout << "You win the round!" << endl;
            wins[0]++;
        } else if (botScore > playerScore) {
            cout << "Bot wins the round!" << endl;
            wins[1]++;
        } else {
            cout << "It's a tie!" << endl;
        }
        cout << "Score: You " << wins[0] << " - Bot " << wins[1] << endl;

        cout << "Play again? (y/n): ";
        cin >> again;
        round++;
    }

    cout << endl << "Final score: You " << wins[0] << " - Bot " << wins[1] << endl;

    return 0;
}