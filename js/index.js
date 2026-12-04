// var name = window.prompt("Enter your name:");
// var age = window.prompt("Enter your age:");

// var birthYear = 2026 - age;

// console.log("Hello " + name + "! You are " + age + " years old and you were born around " + birthYear);

// var egp = Number(window.prompt("Enter amount in EGP:"));

// var usd = egp / 47.22;
// var eur = egp / 54.35;
// var gbp = egp / 61.95;

// console.log( egp + " EGP = $" + usd + " USD, €" + eur + " EUR, £" + gbp + " GBP");

// var  Num = (window.prompt("Enter your number:"));
// if ( Number(Num)% 2==0 ) {
//     console.log("even")
// } else {
//         console.log("odd")
// }


// var time = Number(window.prompt("Enter your time:"));

// if (time >= 0 && time <= 11) {
//     console.log("Good morning!");
// }
// else if (time >= 12 && time <= 17) {
//     console.log("Good afternoon!");
// }
// else if (time >= 18 && time <= 23) {
//     console.log("Good evening!");
// }
// else {
//     console.log("Invalid time!");
// }

// var score1=window.prompt("enter score 1");
// var score2=window.prompt("enter score 2");
// var score3=window.prompt("enter score 3");
// var status;
// var average=(Number(score1)+Number(score2)+Number(score3))/3;
// if ( average>=50){
//    var status="pass";
// }else if(average<50){
//    var status="fail";
// }else{
//     var status="not valid";
// }

// console.log("average = "+average +" status=" + status);



/* question 6 */

// var num1 = window.prompt("enter number 1");
// var num2 = window.prompt("enter number 2");
// var operator = window.prompt("enter operator");
// console.log( Number(num1)+operator+Number(num2) + " = " + eval(Number(num1)+operator+Number(num2)) );

/* question 7 */
// var num=window.prompt("enter a number");
// for(var i=1;i<=10;i++){
//     console.log(num+" * "+i+" = "+(Number(num)*i));
// }

/* question 8 */

// for(var i=1;i<=10;i++){
//     if(i%2==0){
//         console.log(i);
//     }
// }

// var factorial = 1;
// for (var i = 1; i <= 5; i++) {
//     factorial = factorial * i;
// }
// console.log(factorial)

// var n = 1;
// while (n * n <= 50) {
//     n++;
// }
// console.log(n);


// var num1 = Number(window.prompt("Enter the first number:"));
// var num2 = Number(window.prompt("Enter the second number:"));
// num1 = num1 + num2;
// num2 = num1 - num2;
// num1 = num1 - num2;
// console.log("After Swapping: num1=" + num1 + ", num2=" + num2);

// var age = Number(window.prompt("Enter your age:"));
// var hasTicket = Boolean(window.prompt("Do you have a ticket? (yes/no)") === "yes");

// var access = age >= 18 || hasTicket;

// console.log("Access granted: " + access);



// var a = Number(window.prompt("Enter the first number:"));
// var b = Number(window.prompt("Enter the second number:"));
// var c = Number(window.prompt("Enter the third number:"));
// var largest;
// if (a > b) {
//     if (a > c) {
//         largest = a;
//     }
//     else {
//         largest = c;
//     }
// }
// else {
//     if (b > c) {
//         largest = b;
//     }
//     else {
//         largest = c;
//     }
// }
// console.log("Largest number is: " + largest);



// var hours = Number(window.prompt("Enter hours worked:"));
// var rate = Number(window.prompt("Enter hourly rate:"));
// var regular;
// var overtime;
// var total;
// if (hours > 40) {
//     regular = 40 * rate;
//     overtime = (hours - 40) * rate * 1.5;
// }
// else {
//     regular = hours * rate;
//     overtime = 0;
// }
// total = regular + overtime;
// console.log("Regular: $" + regular + ", Overtime: $" + overtime + ", Total: $" + total);

// var weight = Number(window.prompt("Enter your weight in kg:"));
// var height = Number(window.prompt("Enter your height in meters:"));

// var bmi = weight / (height * height);
// var category;

// if (bmi < 18.5) {
//     category = "Underweight";
// }
// else if (bmi < 25) {
//     category = "Normal weight";
// }
// else if (bmi < 30) {
//     category = "Overweight";
// }
// else {
//     category = "Obese";
// }

// console.log("BMI: " + bmi.toFixed(2) + " - " + category);

// var amount = Number(window.prompt("Enter purchase amount:"));

// var tax = amount * 0.10;
// var discount;

// if (amount > 100) {
//     discount = amount * 0.05;
// }
// else {
//     discount = 0;
// }

// var finalPrice = amount + tax - discount;

// console.log("Subtotal: $" + amount + ", Tax: $" + tax + ", Discount: $" + discount + ", Final: $" + finalPrice);



// var operation = Number(window.prompt("Enter operation (1: Balance, 2: Withdraw, 3: Deposit):"));
// var currentBalance = Number(window.prompt("Enter current balance:"));
// var amount;
// switch (operation) {

//     case 1:
//         console.log("Your balance is: $" + currentBalance);
//         break;

//     case 2:
//         amount = Number(window.prompt("Enter withdrawal amount:"));

//         currentBalance = currentBalance - amount;

//         console.log("Withdrew $" + amount + ". New balance: $" + currentBalance);
//         break;

//     case 3:
//         amount = Number(window.prompt("Enter deposit amount:"));

//         currentBalance = currentBalance + amount;

//         console.log("Deposited $" + amount + ". New balance: $" + currentBalance);
//         break;

//     default:
//         console.log("Invalid operation!");
// }



// var rows = Number(window.prompt("Enter number of rows:"));
// for (var i = 1; i <= rows; i++) {
//     var stars = "";
//     for (var j = 1; j <= i; j++) {
//         stars = stars + "*";
//     }

//     console.log(stars);
// }

// var num = window.prompt("Enter a number:");
// var sum = 0;
// for (var i = 0; i < num.length; i++) {

//     sum = sum + Number(num[i]);

// }
// console.log("Sum of digits: " + sum);


























