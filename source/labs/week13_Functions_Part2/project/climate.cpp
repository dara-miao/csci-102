#include <iostream>

using namespace std;

#define ABSOLUTE_ZERO (-273.15)

/**
 * @brief Prints the elements of an array to the console.
 * 
 * Outputs the values in the given array, one per line, for the first `n` elements.
 * 
 * @param nums The array to be printed.
 * @param n The number of elements to display.
 */
void printArray(double nums[], int n);

int main() {
    /**
     * @brief Collects temperature inputs from the user and processes them.
     * 
     * The program reads temperature values until an invalid input is entered 
     * (below absolute zero). For each valid input:
     * - It stores the temperature in an array.
     * - It updates and displays the minimum, maximum, and average values.
     * 
     * Additional functionality to be implemented includes:
     * - Reversing the array of temperatures.
     * - Calculating and displaying a 7-day rolling average.
     */

    double temperatures[1000];
    double input;
    int num_temperatures = 0;

    cin >> input;

    while (input >= ABSOLUTE_ZERO) {
        temperatures[num_temperatures++] = input;

        double min, max, average;

        // TODO: Call functions to calculate:
        // - Minimum value of temperatures.
        // - Maximum value of temperatures.
        // - Average of all temperatures.

        cout << "Minimum so far: " << min << endl;
        cout << "Maximum so far: " << max << endl;
        cout << "Average so far: " << average << endl;

        cin >> input;
    }

    // TODO: Implement a function to reverse the array of temperatures.

    // TODO: Implement a function to calculate a rolling 7-day average.

    return 0;
}


// TODO: Implement a function to compute the minimum value in an array of doubles

// TODO: Implement a function to compute the maximum value in an array of doubles

// TODO: Implement a function to compute the average value in an array of doubles

// TODO: Implement a function to reverse an array of doubles

// TODO: Implement a function to compute the rolling 7 day averages for an array
//       of doubles


void printArray(double nums[], int n) {
    for (int i = 0; i < n; i++) {
        cout << nums[i] << endl;
    }
}