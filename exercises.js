/* Exercise E1.1: Write a program that defines two variables, the base, and height of a rectangle, 
and calculates its area and the perimeter */
const base = 5;
const height = 4;
const rectangle = base * height;
const perimeter = (base * 2) + (height * 2);
console.log(rectangle, perimeter);

/* Exercise E1.2: Write a program that initializes an array with all values at 0. 
Then loop over that array and change each value in the array with the value of the index. */
const arr = Array(5).fill(0);
for (let i = 0; i < arr.length; i++) {
    arr[i] = i;
    console.log(arr);
}

/* E1.3 Rewrite the loop for (let i=0; i<=10; i++) { console.log(i) } using a while loop. */
let i=0;
while (i<=10) {
    console.log(i);
    i++;
}

/* E1.4 Write a program that finds the smallest and biggest number in an array and prints them */
const numbers = [3, 7, 2, 30, 4];
const min = Math.min(...numbers);
const max = Math.max(...numbers);
console.log('Smallest:', min, 'Biggest:', max);

// Another solution.
const numbers2 = [1, 6, 22, 48, 7];
let smallest = 0;
let highest = 0;
for (let item of numbers2) {
    if (item < smallest || smallest === 0) {
        smallest = item;
    }
    if (item > highest || highest === 0) {
        highest = item;
    }
}
console.log('Smallest:', smallest, 'Highest:', highest);

/* E1.5 Write a program that, given an initial number, tries to find it in an array, 
and prints true or false depending on the result. 
Try to do it with 3 different kinds of loops. */
const num = 3;
const findNum = [5, 75, 2, 3, 9];

// For loop
let found = false;
for (let i=0; i<findNum.length; i++) {
    if (findNum[i] === num) {
        found = true;
        break;
    }
}
console.log('For loop:', found);

// While loop
found = false;
let i=0;
while (i<findNum.length) {
    if (findNum[i] === num) {
        found = true;
        break;
    }       
    i++
}
console.log('While loop:', found);

// Do While loop
const num = 3;
const findNum = [5, 75, 2, 3, 9];
let found = false;
let i=0;
do {
  if (findNum[i] === num) {
        found = true;
        break;
    }       
    i++
}  while (i<findNum.length);
console.log('Do while loop:', found);

// For of loop
const num = 3;
const findNum = [5, 75, 2, 3, 9];
let found = false;
for (const item of findNum) {
  if (item === num) {
    found = true;
    break;
  }
}
console.log('For of loop:', found);