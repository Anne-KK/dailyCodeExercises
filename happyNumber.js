/* Happy Numbers: According to Wikipedia a happy number is defined by the following process :

"Starting with any positive integer, replace the number by the sum of the squares of its digits, and repeat the process until the number equals 1 (where it will stay), or it loops endlessly in a cycle which does not include 1. Those numbers for which this process ends in 1 are happy numbers, while those that do not end in 1 are unhappy numbers (or sad numbers)". 
Write a JavaScript program to find and print the first 5 happy numbers. */

// Any positive number: 1, 4, 11, 12, 50
// Replace the number by the sum of the squares of its digits:
// Beispiel: 11 -> 1*1 + 1*1 = 2; 2*2=4; 4+4=16; 37; 9+49=58; 25+64=89; 64+81=145...
// 1. Identify the digits
        // Methode 1: String, aufsplitten und wieder in Zahl umwandeln
        // let num= 82
        // let digits= String(num).split('').map(Number)
        // console.log(digits) // [8, 2]

        /*Erklärung:
            1. String(num) → "82"
            2. .split('') → ["8", "2"]
            3. .map(Number) → [8, 2] (wandelt die Strings wieder in Zahlen um) */
        
        // Methode 2: 
        // let num = 82
        // let digits = []
        // while (num >0) {
        //     let digit = num % 10
        //     digits.unshift(digit)
        //     num = Math.floor(num/10)
        // }
        // console.log(digits) //[8, 2]

// 2. Square the digits and sum the squares: Loop through the array

        // for (let i=0; i<digits.length; i++) {
        //     let arraySquare= []
        //     let square = i*i
        //     arraySquare.push(square)
        //     console.log(arraySquare)
        // }
        // let sum = arraySquare.reduce((acc, curr) => {
        //     return acc + curr **2
        // }, 0)
        // console.log(sum)

// 3. Compare whether the sum equals one (sum===1) and print
// let happyNumbers = []
// if (sum === 1) {
//     happyNumbers.push(sum)
//     console.log('happy number: ' + sum)
// } else {
//     num = sum
// }

// 5. Stop after 5 prints: Erstelle ein Array mit happy numbers und stoppe when array.length =5

// Complete solution:

// Function to check if a number is happy (without using Set)
function isHappy(num) {
  let seen = []; // store all numbers we've already encountered

  while (num !== 1 && !seen.includes(num)) {
    seen.push(num); // record this number to detect loops later

    // calculate the sum of the squares of the digits
    let digits = String(num).split('').map(Number);
    num = digits.reduce((sum, digit) => sum + digit ** 2, 0);
  }

  // if we reached 1 → happy, otherwise (loop) → unhappy
  return num === 1;
}

// find the first 5 happy numbers
let happyNumbers = [];
let n = 1;

while (happyNumbers.length < 5) {
  if (isHappy(n)) {
    happyNumbers.push(n);
  }
  n++;
}

console.log("First 5 Happy Numbers:", happyNumbers);
