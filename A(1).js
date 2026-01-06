//Day 1 Basic + Variables + Types + Operators
//A Predict the output(Write output + 1-line reason)

//1 console.log(typef null);
console.log(typeof null);
 //object Output 
 // Reason : because  null was treated as object and we consider null as empty and object as 0) 

 //2 console.log([] == false)
console.log([] == false);
 // Output True 
 // Reason : because [] empty string is also 0 and false is also 0 so when we compare 0 == 0 we get the result true)

 //3 consol.log("5" + 2);
console.log("5" + 2);
 //output 52
 // Reason : 5 is string and 2 is number and it has string Concatenation)

 //4 console.log("5" - 2);
console.log("5" - 2);
 // output 3 
 // Reason : because minus is a numeric operator and it does not have string subtraction)

 //5 console.log(Boolean(""));
console.log(Boolean("")); 
 //output false
 // Reason: because it does not have the value inside the string so we consider as false)

 //6 console.log(Boolean("0"));
console.log(Boolean("0")); 
 //output true
 // Reason : because it has value inside the string so we consider as true)

 //7 console.log(0 === -0); 
console.log(0 === -0); 
//output true
//Reason: because 0 does not have derection so +0 and -0 is same only for zero cases, but for others it does not same even if the they have same number when they have the different sign(+/-) )

//8 console.log(NaN === NaN);
console.log(NaN === NaN); 
//output false 
// Reason : because NaN means not a number so it does not same as the first NaN with the Second NaN  )

//9 console.log(Number("10px")); 
console.log(Number("10px")); 
//output NaN 
// Reason : because the string "10px" is contain px so it cannot convert into number so it gives the result as NaN)

//10 console.log(1 + true + "2"); 
console.log(1 + true + "2"); 
//output 22 
// Reason : because we consider true as 1, so when we added string and number we get 22 

// B Fix the Code (make it correct) 
//1 convert string "100" to number and add 20 -> output 120
let string = "100";
let number = Number(string);
console.log(number);
//output 100

let num = 20;
console.log(number+num);
//output 120


//2  swap two variables without temp variables
let a = 1;
let b = 2;
[a,b] = [b,a]; // a = 2 , b= 1
console.log(a,b);
//output 2,1

//3  write a function isTruthy(value) returning true/false using JS truthy rules

function isTruthy(value) {
  return Boolean(value);
}

console.log(isTruthy(1));      // true
console.log(isTruthy(0));      // false

//4 Take input age and print "adult" if >=18 else "minor"
 let age = 19;
 if ( age <= 18 ) {
    console.log("Minor");
 } else{
    console.log("Adult");
 };

//C Mini tasks (write functions)

//1 sum(a,b)
let x = 1;
let y = 2;

function sum() {
  return x + y;
}

console.log(sum());
// output 3

//2 areaOfCircle(r) (use Math.PI, round to 2 decimals)
function AreaOfCircle(r) {
  return Number((Math.PI * r * r).toFixed(2));
}

let radius = 2;
let area = AreaOfCircle(radius);

console.log("Area of Circle:", area);
//output Area of circle : 12.57

//3 toUpperCaseFirst(str) -> "hello" -> "Hello"
function greeting(letters){
    return letters[0].toUpperCase() + letters.slice(1).toLowerCase();
}
console.log(greeting("hello"));
//Output Hello

//4 lastDigit(n)
function lastDigit(n) {
  return Math.abs(n) % 10;
}


let result = lastDigit(123453);
console.log(result);
//output 3


//5 isEven(n)
 function isEven(n) {
  return n % 2 === 0;
}
let nnumber = 6;

console.log(isEven(nnumber));
//output true

//6 compare(a,b) -> return "a>b" | "a<b" | "equal"
function compare(a,b){
    if (a>b){
        console.log("b is greater than a");
    } else if (a === b) {
        console.log("a is equal to b");
    }else {
        console.log("a is less than b");
        
    }
}

console.log(compare(6,6));
//output a is equal to b











