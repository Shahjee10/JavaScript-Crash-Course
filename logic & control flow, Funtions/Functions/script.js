
 // A function is only executed when being called this is also known as invoking a function.

// A function declaration.(defining a function)
// function square(number)
// {
//     return number * number;
// }
// // A function call.(calling/executing a function)
// const result = square(5);
// console.log(result); // Output: 25

// //A function declaration.
// function name(params)
// {
//     //statements
//     // have access to 'this' keyword
// }

// //A function expression.
// const name = function(params)
// {
//     //statements
// }

// AN arrow function is the modern way of creating functions.
// const name = (params) => {
//     //statements
// }

//  function sayHi(name){
//     console.log(`Hi, ${name}`)
//  }

//  sayHi('Ahmed');

// return undefined.

// function add(a, b)
// {
//     return a+b;
// }

// const sum = add(5, 10);
// console.log(sum); // Output: 15

//if there are multiple returns in a function it will always return the first one and immediately exit the function.

//example of multiple returns in a function.
// function test(){
//     return true;
//     return false;
// }

// const bool = test();
// {
//   console.log(bool)//output true.
// }


// Arrow Functions.

const square = (number) => {
  return number * number;
};

// A function call.
const result1 = square(5);
console.log(result1);

//another way of returning in one line
    const add = (number) => number +number;

    const result2 = add(5);
    console.log(result2);

     
































// function checkAge(age) {
//     if (age > 18) {
//         console.log('you may enter');
//     } else if (age === 18) {
//         console.log('you are just allowed!');
//     } else {
//         console.log('you are not allowed!');
//     }
// }

// // The while loop.
// function printNumbersWhile() {
//     let i = 0;
//     while (i < 10) {
//         console.log(i);
//         i++;
//     }
// }

// // The for loop.
// function printNumbersFor() {
//     for (let j = 0; j < 10; j++) {
//         console.log(j);
//     }
// }
