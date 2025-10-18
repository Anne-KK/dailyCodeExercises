/* https://www.w3resource.com/javascript-exercises/javascript-conditional-statements-and-loops-exercises.php */

/* Exercise 2: Write a JavaScript conditional statement to find the sign of the product of three numbers. Display an alert box with the specified sign. */
        //let x = 3
        //let y = -7
        //let z = 2

        //let product = x*y*z

        //if (product<0) {
        //    alert("The sign is -")
        //} else {
        //    alert("The sign is +")
        //}

/* Excercise 3: Write a JavaScript conditional statement to sort three numbers. Display an alert box to show the results. Sample numbers : 0, -1, 4, Output : 4, 0, -1 */

        //let a = 0
        //let b= -1
        //let c =4

        //if (a>b && a>c) {
        //    if (b>c) {
        //        console.log(a + "," + b + "," + c)
        //    } else {
        //        console.log(a + "," + c + "," + b)
        //    }
        //} else if (b>a && b>c) {
        //    if (a>c){
        //        console.log(b + "," + a + "," + c)
        //    } else {
        //        console.log(b + "," + c + "," + a)
        //    } 
        //} else if (c>a && c>b) {
        //    if (a>b) {
        //        console.log(c + "," + a + "," + b)
        //    } else {
        //        console.log(a + "," + b + "," + a)
        //    }
        //}

/* Excercise 4: Write a JavaScript conditional statement to find the largest of five numbers. Display an alert box to show the results. Sample numbers : -5, -2, -6, 0, -1; Output : 0 */
        //
        //let a = -5;
        //let b = -2;
        //let c = -6;
        //let d = 0;
        //let f = -1;

        // Checking the conditions to determine the maximum value
        //if (a > b && a > c && a > d && a > f) {
        //    console.log(a);
        //} else if (b > a && b > c && b > d && b > f) {
        //    console.log(b);
        //} else if (c > a && c > b && c > d && c > f) {
        //    console.log(c);
        //} else if (d > a && d > c && d > b && d > f) {
        //    console.log(d);
        //} else {
        //    console.log(f);
        //} 

/* Exercise 5: Write a JavaScript for loop that iterates from 0 to 15. For each iteration, it checks if the current number is odd or even, and displays a message on the screen.
Sample Output : "0 is even"; "1 is odd"; "2 is even" */

//Numbers; num is even; num is odd.

/*for (let i=0; i<=15; i++) {
    if (i === 0){
        console.log(`${i} num is even`)
    } else if (i % 2 === 0) {
        console.log(`${i} num is even`)
    } else {
        console.log(`${i} num is odd`)
    }
} */

/* Exercise 6: Write a JavaScript program that computes the average marks of the following students. Then, this average is used to determine the corresponding grade. */

// The marks:
// let David = 80
// let Vinoth = 77
// let Divya = 88
// let Ishitha = 95
// let Thomas = 68

// Compute average marks
// let average = (David + Vinoth + Divya + Ishitha + Thomas) / 5

// let grade;

// if (average < 60) {
//     grade = "F";
// } else if (average < 70) {
//     grade = "D";
// } else if (average < 80) {
//     grade = "C";
// } else if (average < 90) {
//     grade = "B";
// } else {
//     grade = "A";
// }

// console.log(`Average marks: ${average}`);
// console.log(`Grade: ${grade}`);

// Solution 2 with array
// let marks = [80, 77, 88, 95, 68]

// const aver = marks.reduce((acc, curr) => (acc + curr), 0) / marks.length

// let grade;

// if (average < 60) {
//     grade = "F";
// } else if (average < 70) {
//     grade = "D";
// } else if (average < 80) {
//     grade = "C";
// } else if (average < 90) {
//     grade = "B";
// } else {
//     grade = "A";
// }

// Alternative with switch
// let grade;

// switch (true) {
//     case (average < 60):
//         grade = "F";
//         break;
//     case (average >= 60 && average < 70):
//         grade = "D";
//         break;
//     case (average >= 70 && average < 80):
//         grade = "C";
//         break;
//     case (average >= 80 && average < 90):
//          grade = "B";
//         break;
//     case (average >= 90 && average <= 100):
//         grade = "A";
//         break;
//     default:
//         grade = "Invalid mark";
// }

// console.log(`Average marks: ${average}`);
// console.log(`Grade: ${grade}`);

/* Write a JavaScript program that iterates integers from 1 to 100. But for multiples of three print "Fizz" instead of the number and for multiples of five print "Buzz". For numbers multiples of both three and five print "FizzBuzz". */

// numbers: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10...100 -> loop
// num % 3 === 0 -> 'Fizz'
// num % 5 === 0 -> 'Buzz'
// num % 3 === 0 && num % 5=== 0 -> 'FizzBuzz'

// function fizzBuzz() {
//     for (let num = 1; num <=100; num++) {
//         if (num % 3 === 0 && num % 5=== 0) {
//             console.log('FizzBuzz')
//         } else if (num % 3 === 0){
//             console.log('Fizz')
//         } else if (num % 5=== 0) {
//             console.log('Buzz')
//         } else {
//             console.log(num)
//         }
//     }
// }

// Another solution (with string concatenation):
// for (let num = 1; num <= 100; num++) {
//   let output = '';
// 
//   if (num % 3 === 0) output += 'Fizz';
//   if (num % 5 === 0) output += 'Buzz';

//   console.log(output || num);
// }

// Another solution (with the ternary operator)
// for (let num = 1; num <= 100; num++) {
//   console.log(
//     num % 3 === 0 && num % 5 === 0 ? 'FizzBuzz' :
//     num % 3 === 0 ? 'Fizz' :
//     num % 5 === 0 ? 'Buzz' :
//     num
//   );
// }

/* Happy Numbers: According to Wikipedia a happy number is defined by the following process :

"Starting with any positive integer, replace the number by the sum of the squares of its digits, and repeat the process until the number equals 1 (where it will stay), or it loops endlessly in a cycle which does not include 1. Those numbers for which this process ends in 1 are happy numbers, while those that do not end in 1 are unhappy numbers (or sad numbers)". 
Write a JavaScript program to find and print the first 5 happy numbers. */

// Any positive number: 1, 4, 11, 12, 50
// Replace the number by the sum of the squares of its digits:
// Beispiel: 11 -> 1*1 + 1*1 = 2; 2*2=4; 4+4=16; 37; 9+49=58; 25+64=89; 64+81=145...
// 1. Identify the digits
        // Methode 1: String, aufsplitten und wieder in Zahl umwandeln
        let num= 82
        let digits= String(num).split('').map(Number)
        console.log(digits) // [8, 2]

        /*Erklärung:
            1. String(num) → "82"
            2. .split('') → ["8", "2"]
            3. .map(Number) → [8, 2] (wandelt die Strings wieder in Zahlen um) */
        
        // Methode 2: 
        let num = 82
        let digits = []
        while (num >0) {
            let digit = num % 10
            digits.unshift(digit)
            num = Math.floor(num/10)
        }
        console.log(digits) //[8, 2]

// 2. Square the digits and sum the squares: Loop through the array

        for (let i=0; i<digits.length; i++) {
            let arraySquare= []
            let square = i*i
            arraySquare.push(square)
            console.log(arraySquare)
        }
        let sum = arraySquare.reduce((acc, curr) => {
            return acc + curr
        }, 0)
        console.log(sum)

// 3. Compare whether the sum equals one (sum===1) and print
happyNumbers = []
if (sum === 1) {
    happyNumbers.push(sum)
    console.log('happy number: ' + sum)
} else {
    num = sum
}

// 5. Stop after 5 prints: Erstelle ein Array mit happy numbers und stoppe when array.length =5


