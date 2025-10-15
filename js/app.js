

/*


//Definiera funktionen och dess inputdata (a och b)
function myFirstfunction(a,b){
  //input datan a och b används för att göra en numerisk operation
  let z = a+b;
  //returnera värdet av z
  return z;
}

//definiera en variabel där vi ska spara returnerade datan dfrån funktionen
let results;
//sätt returnerade datan från funkrionen till värdet av resultatet
results = myFirstfunction(7, 6)
// printa returnerade datan
console.log (results)





// CIRCLE RADIUS

function circleArea(radius) {
  // The formula for the area of a circle is PI * radius^2
  return Math.PI * Math.pow(radius, 2);
}

let circleRadius = 2;
let area = circleArea(circleRadius);

console.log(`The area of a circle with radius ${circleRadius} is: ${area}`);



//NEGATION
function negation(num) {
  return -num;
}

let input = 11;
let output = negation(input);

console.log(`Negationen av talet är ${output} `);





// BMI
function BMI (weight, height)    {
  return weight / (height * height);
}

let weight = 70;
let height = 1.8;
let calc = BMI (weight, height) ;

console.log(`The BMI is  ${calc.toFixed(1)} `);


// HYPOTENUSAN
function calculateHyp (a , b ) {
  return Math.sqrt(a*a + b*b)
}

let a = 3;
let b = 4;

let hyp = calculateHyp(a, b);

console.log(`hypotenusan är ${hyp}`);

//SEKUNDER TILL MIN OCH SEKUND

function calcSec(totalSec) {
  let minutes = Math.floor(totalSec/60);
  let seconds = totalSec%60;
  let secMin = minutes + ";" + seconds
  return ( secMin ) ;

}

let inputs = 111 ;
let result = calcSec(inputs);

console.log(`Result is ${result}`);







let bottles = 10;

console.log (`${bottles} green bottles are hanging on the wall. ${bottles} green bottles are hanging on the wall`);
console.log (` and if one green bottle should accidentally fall, ${bottles - 1} green bottles would be haning on the wall`)







// EXERCISE BOOLEAN P7

const birthYear = 2030;
const currentYear = 2025;

let age = currentYear - birthYear;

let isChild = age <= 10;
let isTeenager = age > 10 && age < 18;
let isAdult= age  >= 18

let notBorn = age <= 0;

console.log(`You are a child ${isChild}`)

console.log(`You are a teenager ${isTeenager}`)

console.log(`You are a adult  ${isAdult}`)

console.log(`You are not born yet = ${notBorn}`)




// CONDITIONAL BRANCHINHG P8

let playerTouchGround = false;

if(playerTouchGround) { // if-scope-start
  console.log("Player is on the ground.");
  console.log("Player can jump.")
}

if(!playerTouchGround) {
  console.log("Player is not touching the ground.");
}

console.log(playerTouchGround)

let playerTouchGround = false;
let playerHasJetpack = false;

if (playerTouchGround) {
  console.log( "Player is on the ground");
  console.log(`player can jump`);
}
 else if (playerHasJetpack) {
  console.log("player jets away");
}
else {
  console.log(`you cant do anything right now`)
}


let buttonText;
let isSubscribed = true ;

if (isSubscribed) {
  buttonText = "UNSUBSCRIBE";
}
else {
  buttinText = "Please subscribe";
}
console.log(buttonText);



let birthYear = 2000;
let favouriteNumber = 21;
let currentYear = 2015;


let age = currentYear - birthYear;

if (age <= 10 ) {
  console.log("You are a child ")
}
else if ( age < 18) {
  console.log("You are a teenager ")
}
else if ( age >= 18 ) {
  console.log("You are an adult ")
}
else {
  console.log("Invalid birthyear")
}


// Bigger number
if (age > favouriteNumber) {
  console.log("the bigger number is " + age)
}
else {
  console.log("The bigger number is " + favouriteNumber )
}

// Even number

if (favouriteNumber % 2 === 0 ) {
  console.log("Favourite number is a even number")
}
else {
  console.log("favorite nyumber is a odd number")
}


// EXERCISE FUNCTIONS P9

function moveForward(steps) {
  for (let i = 0; i < steps; i++) {
    console.log("Move forward");
  }
}

function turnRight (){
console.log("Turn Right")
}

function turnLeft () {
  turnRight ();
  turnRight ();
  turnRight ();
}

function turnAround () {
  turnRight ();
  turnRight ();
}

moveForward(3);    // Gå tre steg
turnAround();      // Vänd
moveForward(3);    // Gå tre steg
turnLeft();        // Sväng vänster
moveForward(3);    // Gå tre steg
turnLeft();        // Sväng vänster
moveForward(1);    // Gå ett steg
turnAround();      // Vänd
moveForward(1);    // Gå ett steg



// Return
function sayManyThings() {
  console.log("I can say one thing.");
  return "but can i say many things?";
}

console.log(sayManyThings());




// EXERCISE: P11 For loops

// 13 diferent random numbefrs
for (let i = 0 ; i <= 13; i++) {
  let randomNumber = Math.floor(Math.random() * 6) + 1;
  console.log(randomNumber);
}

// start at 1, multiply the number of each iteration by 2 and stop at 1024
for (let numb = 1; numb <= 1024; numb *=  2) {
console.log(numb);
}

// start at 10 and count down until 0
for (let num = 10; num >= 0; num --) {
  console.log(num);
}

// Write a function that has 2 numbers as parameters and returns the first number to the power of the second number.
// (power = upphöjt till)

function powerNumber (base, exponent){
return base ** exponent;
}
console.log(powerNumber(4,24))


// Philips lösning
function numPow (num1,num2) {
  let sum = 1;
  for(let i =1; i <= num2;  ++i) {
    sum *= num1;
  }
  return sum;
}
console.log(numPow(4,24))


 */

// EXERCISE P12 ARRAY
let randomNumberList = [];
const numMax = 10;
for(let i = 0; i < numMax; i++) {
 randomNumberList.push(Math.floor(Math.random() * 10));
}
console.log(randomNumberList);


