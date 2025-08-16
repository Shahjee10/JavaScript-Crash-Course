/*DATA TYPES
strings: "hello everyone, i'm here".

numbers: 5,6,7.

booleans: true or false.

undefined: undefined.

object: it is the most important data type and forms the building blocks for modenr JS.

symbol: extremely rarely used.
*/

//ctrl + / to comment or uncomment line.

//string.
const exampleString = 'string';
console.log(exampleString);
 
/*
single quotes and double quotes are identicial.

backticks are used for template literals, allowing for multi-line strings and string interpolation/executing another varibale in the same line.
*/

const name = 'Ahmed';
const name2 = 'Maria';
console.log(`name: ${name}, name2: ${name2}`);

//typeof is used to determine the data type of a variable.
console.log(typeof exampleString);
console.log(typeof name);
console.log(typeof name2);

//numbers.
 const firstnumber = 10;
 const secondnumber = 25;
 const result = firstnumber + secondnumber;

 console.log(typeof result);

 //booleans.
const isCool = true;

if(isCool){
    console.log('You are cool!');
}
else{
    console.log('You are not cool!');
}

//another example.

const playerName = 'Messi';
   if  (playerName === 'Messi')
   {
      console.log('The GOAT');
   }
   else{
    console.log('mid player');
   }

//null is a special value that represents the intentional absence of any object value.
let age = null;
 age = 12;
console.log(age);

//undefined is a special value that represents the absence of any value.
 let x;

 console.log(x); 

 //objects.
 const person = {
    name:'john',
    age:25,
 }

  console.log(person);
  //dot notation.
 console.log(typeof person.age);
 
 //array.
 const arr = [1, 2, 3, 4, 5];
 console.log(arr);

 //date is an object that represents a specific point in time.
  const date = new Date();

  console.log(date);


//JavaScript is dynamically typed 




