/* Write a JavaScript program to find the Armstrong numbers of 3 digits. Note : An Armstrong number of three digits is an integer such that the sum of the cubes of its digits is equal to the number itself. For example, 371 is an Armstrong number since 3**3 + 7**3 + 1**3 = 371. */

/* 3-Digit Armstrong Numbers
Write a JavaScript program to find the Armstrong numbers of 3 digits.
Note : An Armstrong number of three digits is an integer such that the sum of the cubes of its digits is equal to the number itself. For example, 371 is an Armstrong number since 3**3 + 7**3 + 1**3 = 371. 
num === sum(digits**3) */
// 3-Digit Armstrong Number Check
function findArmstrongNumber(num) {
  // Get the digits as an array of numbers
  let digits = String(num).split('').map(Number); // e.g. [3, 7, 1]
  // Sum of cubes of digits
  let sum = digits.reduce((acc, val) => acc + val ** 3, 0);
  // Compare sum with num
  if (sum === num) {
    console.log("Armstrong Number: " + num);
  } else {
    console.log("Not an Armstrong Number");
  }
}
// Test
findArmstrongNumber(371); // Armstrong Number: 371
findArmstrongNumber(123); // Not an Armstrong Number

Extend it so it finds all 3-digit Armstrong numbers automatically (from 100 to 999)
// 3-Digit Armstrong Number Check
function findArmstrongNumber() {
for (let num = 100; num <= 999; num++) {
  // Get the digits as an array of numbers
  let digits = String(num).split('').map(Number); // e.g. [3, 7, 1]
  // Sum of cubes of digits
  let sum = digits.reduce((acc, val) => acc + val ** 3, 0);
  // Compare sum with num
  if (sum === num) {
    console.log("Armstrong Number: " + num);
  }
}
}

Without using methods:
  // Get the digits as an array of numbers
 //  Instead of: let digits = String(num).split('').map(Number); // e.g. [3, 7, 1]
let hundreds = Math.floor(num / 100);
  let tens = Math.floor((num % 100) / 10);
  let ones = num % 10;
  // Sum of cubes of digits
  // Instead of: let sum = digits.reduce((acc, val) => acc + val ** 3, 0);
  let sum = hundreds ** 3 + tens ** 3 + ones ** 3;

Compare sum with num with Ternary Operator:
// Compare sum with num (ternary version)
sum === num
  ? console.log("Armstrong Number: " + num)
  : null; // or omit entirely if you don't need the "else"

sum === num
  ? console.log("Armstrong Number: " + num)
  : console.log("Not an Armstrong Number: " + num);

// General Armstrong Number Finder
function findArmstrongNumbersInRange(start, end) {
  for (let num = start; num <= end; num++) {
    let digits = String(num).split('').map(Number);
    let power = digits.length; // number of digits
    let sum = digits.reduce((acc, val) => acc + val ** power, 0);

    if (sum === num) {
      console.log("Armstrong Number: " + num);
    }
  }
}
// Example: find all Armstrong numbers up to 9999
findArmstrongNumbersInRange(1, 9999);

Another Solution:
function isArmstrong(num) {
  let hundreds = Math.floor(num / 100);
  let tens = Math.floor((num % 100) / 10);
  let ones = num % 10;

  let sum = hundreds ** 3 + tens ** 3 + ones ** 3;

  return sum === num;
}

for (let num = 100; num <= 999; num++) {
  if (isArmstrong(num)) {
    console.log("Armstrong Number: " + num);
  }
}
