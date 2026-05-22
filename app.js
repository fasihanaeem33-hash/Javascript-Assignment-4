// ================= VARIABLES =================

// Q2
let userName = "Fasiha";
console.log(userName);

// Q3
const ageConst = 20;
// ageConst = 25; // Error

// Q4
var a = 10;
var a = 20;

console.log(a);

// Q5
const arrMutable = [1,2];

arrMutable.push(3);

console.log(arrMutable);

// Q6
let name = "Fasiha";
let age = 21;
let city = "Karachi";

console.log(`My name is ${name} and I live in ${city}`);


// ================= STRING METHODS =================

// Q1
let user = "Fasiha";

console.log(user.toUpperCase());
console.log(user.toLowerCase());

// Q2
let str = "javascript";

console.log(str.slice(0,4));

// Q3
let fullName = "Muhammad Fasiha";

console.log(fullName.slice(9,14));

// Q4
console.log(str.charAt(0));
console.log(str[0]);

// Q5
let lowerUser = "FAsiha";

console.log(lowerUser.toLowerCase());

// Q6
let para = "My name is Fasiha";

let words = para.split(" ");

console.log(words);


// ================= ARRAYS =================

// Q2
let fruits = ["Apple","Banana","Orange","Mango","Grapes"];

console.log(fruits);

// Q3
fruits.push("Pineapple");
console.log(fruits);

fruits.pop();
console.log(fruits);

// Q4
let arr = ["a","b","c"];

arr.splice(1,1,"z");

console.log(arr);

// Q5
console.log(fruits[0]);
console.log(fruits[fruits.length - 1]);

// Q6
let nestedFruits = [["apple"],["banana","orange"]];

console.log(nestedFruits[1][1]);


// ================= ARRAY METHODS =================

// Q2
let arr2 = ["A","B","C"];

arr2.splice(2,0,"Ali");

console.log(arr2);

// Q3
let arr3 = [1,2,3,4,5];

arr3.splice(1,2);

console.log(arr3);

// Q4
let arr4 = [1,2,3,4];

console.log(arr4.slice(1,3));

// Q5
let nums = [1,2,3];

nums.shift();
console.log(nums);

nums.unshift(0);
console.log(nums);

// Q6
let students = ["Ali","Hasan","Ahmed"];

let copy = students.slice();

console.log(copy);


// ================= OBJECTS =================

// Q2
let student = {

  name: "Fasiha",
  age: 21,
  email: "fasiha@gmail.com"

};

console.log(student);

// Q3
console.log(student.name);
console.log(student["name"]);

// Q4
let userObj = {

  name : "Fasiha"

}

console.log(userObj.age);

// Q5
userObj.city = "Karachi";

console.log(userObj);

// Q6
let introUser = {

  name: "Fasiha",
  age: 21

};

console.log(`My name is ${introUser.name} and my age is ${introUser.age}`);


// ================= DATA TYPES =================

// Q4
let undefinedVar;

console.log(undefinedVar);

// Q5
console.log(typeof []);
console.log(typeof {});
console.log(typeof null);

// Q6
let isOnline = true;

console.log(isOnline);

isOnline = !isOnline;

console.log(isOnline);


// ================= CONDITIONAL STATEMENTS =================

// Q2
let evenOdd = 4;

if(evenOdd % 2 === 0){

  console.log("Even");

}else{

  console.log("Odd");

}

// Q3
let number = 0;

if(number > 0){

  console.log("Positive");

}else if(number < 0){

  console.log("Negative");

}else{

  console.log("Zero");

}

// Q4
let num = 5;

if(num > 2){

  console.log("A");

}else{

  console.log("B");

}

// Q5
let email = "admin@gmail.com";
let password = "123";

if(email === "admin@gmail.com" && password === "123"){

  console.log("Login Success");

}else{

  console.log("Invalid");

}


// ================= SWITCH =================

// Q2
let day = 1;

switch(day){

  case 1:
    console.log("Monday");
    break;

  case 2:
    console.log("Tuesday");
    break;

  default:
    console.log("Invalid Day");

}

// Q3
let tab = "home";

switch(tab){

  case "home":
    console.log("Home Page");
    break;

  case "about":
    console.log("About Page");
    break;

  case "setting":
    console.log("Settings Page");
    break;

}

// Q4
let weekDay = "Friday";

switch(weekDay){

case "Friday":

console.log("Holiday")

break

default:

console.log("Working Day")

}

// Q6
let num1 = 10;
let num2 = 5;
let operator = "+";

switch(operator){

  case "+":
    console.log(num1 + num2);
    break;

  case "-":
    console.log(num1 - num2);
    break;

  case "*":
    console.log(num1 * num2);
    break;

  case "/":
    console.log(num1 / num2);
    break;

}


// ================= LOOPS =================

// Q2
for(let i = 1; i <= 10; i++){

  console.log(i);

}

// Q3
for(let i = 1; i <= 20; i++){

  if(i % 2 === 0){

    console.log(i);

  }

}

// Q4
for(let i = 0; i < 3; i++){

  console.log(i);

}

// Q5
let loopFruits = ["Apple","Banana","Orange"];

for(let i = 0; i < loopFruits.length; i++){

  console.log(loopFruits[i]);

}


// ================= NESTED ARRAYS + LOOPS =================

// Q2
let nestedArr = [[1,2],[3,4]]

console.log(nestedArr[1][0])

// Q3
let fruits2 = [

 ["Apple","Banana"],
 ["Orange","Mango"]

];

for(let i = 0; i < fruits2.length; i++){

  for(let j = 0; j < fruits2[i].length; j++){

    console.log(fruits2[i][j]);

  }

}

// Q4
for(let i = 1; i <= 10; i++){

  for(let j = 1; j <= 10; j++){

    console.log(`${i} x ${j} = ${i*j}`);

  }

}

// Q6
for(let i = 1; i <= 4; i++){

  let star = "";

  for(let j = 1; j <= i; j++){

    star += "*";

  }

  console.log(star);

}