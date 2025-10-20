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


