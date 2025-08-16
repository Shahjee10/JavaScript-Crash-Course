//comparison Operators --> true/false
//greater than
console.log(5 > 3); // true
//less than
console.log(5 < 3); // false
//greater than or equal to
console.log(5 >= 3); // true
//less than or equal to
console.log(5 <= 3); // false

//equality
//equal to
console.log(5 == 5); // true
//not equal to
console.log(5 != 3); // true

//strict equality (compare values and data types, returns true only if both are the same)
console.log(5 === 5); // true
console.log(5 === '5'); // false

//strict inequality
console.log(5 !== 3); // true
console.log(5 !== '5'); // true

//loose equality (compare values, ignores data types) not preferred
console.log(5 == '5'); // true

//JavaScript has two set of equality operators: strict (===) and loose (==)
//The good ones are the strict equality operators and the bad ones are loose equality operators.

//Logical Operators.

// OR
// || --> ANY OPERAND IS TRUE --> TRUE
console.log(true || false); // true


// AND && --> ALL OPERANDS ARE TRUE --> TRUE
console.log(true && true); // true
console.log(true && false); // false


// NOT
// ! --> REVERSES THE BOOLEAN VALUE
console.log(!true); // false
console.log(!false); // true
