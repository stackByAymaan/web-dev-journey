// let fnc = function() {
//     console.log('Hello World');
// };

//fat arrow function

// let fnc = () => {
//     console.log("Hellowww");
// };

// fnc();

// parameterized function

// function fnc(v1, v2) {
//   console.log(`${v1} aur ${v2} dono naach rahe hain`);
// }

// fnc("ghoda", "rahul");

//Default + Rest + Spread

// function add(v1, v2 = 2) {
//     console.log(v1 + v2);
// }

// add(1);

// function abcd(...v) {  //rest and spread
//     console.log(v);
// };

// abcd(1,2,3,4,5,6,7,7,8,9);

// jab arguments kai saare ho to humein utne hi parameter banaane padege, issey bachne ke liye, hum rest ka use karte hai ... agar ... function ke parameter space mein lage to wo rest operator hai and agar wo arrays and objects mein lage to wo spread operator

// RETURN

// function abcd(v) {
//     return `Hello ${v}`;
// }

// let val = abcd("Aymaan");
// console.log(val);

//First class function - function ko value ki tarah treat kr skte h

// function abcd(val) {
//     val();
// }

// abcd(function() {
//     console.log("Hello World");
// });    yeh hof ka bhi exmaple h

//Higher Order Function - function jo dusre function ko as a parameter le ya return kare

// function abcd() {
//     return function() {
//         console.log("Hello World");
//     }
// }

// abcd()();  // yeh bhi hof exmaple h

// pure vs impure function - aisa function jo same input pe same output de aur koi side effect na ho usse pure function kehte h
//

// let a = 12;

// function abcd() {
//     console.log("Pure Function")
// }

// abcd();

// aur jo side effect create kare ya same input pe different output de usse impure function kehte h

// let  a = 12;

// function hui(){
//     a++;
// }

// hui();
// console.log(a);

// Clousure - ek function jo return kar ek aur function aur return hone wala function hmesha use kre parent fnc ka koi variable

// function abcd() {
//   let a = 12;
//   return function () {
//     console.log(++a);
//   };
// }

// abcd()();

// lexial scoping

// function abcd() {
//   let a = 12;
//   function defg() {
//     let b = 13;
//     function hijk() {
//       let c = 14;
//     }
//   }
// }


// IIFE (Immediately Invoked Function Expression) - function jo declare hote hi call ho jaye

// (function() {
//     console.log("Hello World");
// })();

// Hosting difference between function declaration and function expression


// abcd();  //no errorr

// function abcd() {
//     console.log("Hello World");
// }


// abcd();  //error

// let abcd = function() {
//     console.log("Hello World");
// }



// covert funtion to arrow function

// function multiply(a,b){
//     return a*b;
// }

// console.log(multiply(2,3));


// let multiply = (a,b) => {
//     return a*b;
// };

// console.log(multiply(2,3));





// checking age is 18 above or not

// function checkage(age){
//     if (age <=18) return "TooYoung";
//     return "Old Enough";
// }

// console.log(checkage(19));



// Create a resuable discount calculator (Hof)

// function discountCalculator(discount) {
//     return function (price) {
//        return price - price * (discount / 100); 
//     };
// }

// // let discounter = discountCalculator(10);
// // discounter(200);

// let ten = discountCalculator(10);
// let twenty = discountCalculator(20);    

// console.log(ten(200));
// console.log(twenty(200));