// Assignment NO 1
// Question NO 1

var e = prompt("What is your city name?");
if (e === "Karachi") {
    alert("Welcome to city of lights");
};

// Question NO 2

var f = prompt("What is your gender?");
if (f === "male") {
    alert("Good Morning Sir.");
} else {
    alert("Good Morning Ma'am.");
};

// Quetion NO 3

var g = prompt("What is the color of road traffic signal?");
if (g === "Red") {
    alert("Must Stop");
} else if (g === "Yellow") {
    alert("Ready to move");
} else {
    alert("Move now");
};

// Quetion NO 4

var d = prompt("How much fuel is remaining in your car?");
if (d < 0.25) {
    alert("Please refill the fuel in your car");
};

// Quetion NO 5

var a = 4;
if (++a === 5) {
    alert("given condition for variable a is true");
};

var b = 82;
if (b++ === 83) {
    alert("given condition for variable b is true");
}

var c = 12;
if (c++ === 13) {
    alert("condition 1 is true");
}

if (c === 13) {
    alert("condition 2 is true");
}

if (++c < 14) {
    alert("condition 3 is true");
}

if (c === 14) {
    alert("condition 4 is true");
};

var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;
if (totalCost === laborCost + materialCost) {
    alert("The cost equals");
};

if (true) {
    alert("True");
}

if (false) {
    alert("False");
}

if ("car" < "cat") {
    alert("car is smaller than cat");
}

// Question NO 6

var sub1Marks = +prompt("Enter Subjects Marks");
var sub2Marks = +prompt("Enter Subjects Marks");
var sub3Marks = +prompt("Enter Subjects Marks");
var obtainMarks = sub1Marks + sub2Marks + sub3Marks;
var totalMarks = 300;
var percentage = obtainMarks / totalMarks * 100;

if (percentage >= 80) {
    document.writeln("<h1>Marks Sheet</h1><br>");
    document.writeln("Total marks : " + totalMarks + "<br>");
    document.writeln("Marks obtained : " + obtainMarks + "<br>");
    document.writeln("Percentage : " + percentage + "%<br>");
    document.writeln("Grade : A-one<br>");
    document.writeln("Remarks : Excellent<br>");
}else if (percentage >= 70) {
    document.writeln("<h1>Marks Sheet</h1><br>");
    document.writeln("Total marks : " + totalMarks + "<br>");
    document.writeln("Marks obtained : " + obtainMarks + "<br>");
    document.writeln("Percentage : " + percentage + "%<br>");
    document.writeln("Grade : A<br>");
    document.writeln("Remarks : Good<br>");
}else if (percentage >= 60) {
    document.writeln("<h1>Marks Sheet</h1><br>");
    document.writeln("Total marks : " + totalMarks + "<br>");
    document.writeln("Marks obtained : " + obtainMarks + "<br>");
    document.writeln("Percentage : " + percentage + "%<br>");
    document.writeln("Grade : B<br>");
    document.writeln("Remarks : You need to improve<br>");
}else {
    document.writeln("<h1>Marks Sheet</h1><br>");
    document.writeln("Total marks : " + totalMarks + "<br>");
    document.writeln("Marks obtained : " + obtainMarks + "<br>");
    document.writeln("Percentage : " + percentage + "%<br>");
    document.writeln("Grade : Fail<br>");
    document.writeln("Remarks : Sorry<br>");
};

// Question NO 7

var secretNum = 5;
var userNum = +prompt("Enter Any Number");
if (userNum === secretNum) {
    alert("Bingo! Correct answer.");
}else if (userNum === 6) {
    alert("Close enough to the correct answer.");
};

// Question NO 8

var h = prompt("Enter Any Number");
if (h % 3 === 0) {
   alert(h + " is divisible by 3");
};

// Question NO 9

var i = prompt("Enter Any Number");
if (i % 2 === 0) {
    alert("You enter an Even Number");
}else {
    alert("You enter an Odd Number");
};

// Question NO 10

var t = +prompt("What is your city temperature?");
if (t > 40) {
    alert("It is too hot outside.");
}else if (t > 30) {
    alert("The Weather today is Normal.");
}else if (t > 20) {
    alert("Today's Weather is cool.");
}else if (t > 10) {
    alert("OMG! Today's weather is so Cool.");
};

// Question NO 11

var firstNum = +prompt("Enter First Number");
var secondNum = +prompt("Enter Second Number");
var operators = prompt("Enter Only Operators Like +, -, *, /, %");
if (operators === "+") {
    var addition = firstNum + secondNum;
    alert("The sum of two numbers is : " + addition);
}else if (operators === "-") {
    var subtraction = firstNum - secondNum;
    alert("The subtract of two numbers is : " + subtraction);
}else if (operators === "*") {
    var multiplication = firstNum * secondNum;
    alert("The multiply of two numbers is : " + multiplication);
}else if (operators === "/") {
    var division = firstNum / secondNum;
    alert("The division of two numbers is : " + division);
}else if (operators === "%") {
    var modulus = firstNum % secondNum;
    alert("The modulus of two numbers is : " + modulus);
};

// Assignment NO 2
// Question 1:
var inputChar = prompt("Q1: Enter a single character (0-9, A-Z, a-z):");

if (inputChar && inputChar.length === 1) {
    var ascii = inputChar.charCodeAt(0);

    if (ascii >= 48 && ascii <= 57) {
        alert("Q1 Result: Input is a NUMBER character.");
    } else if (ascii >= 65 && ascii <= 90) {
        alert("Q1 Result: Input is an UPPERCASE letter.");
    } else if (ascii >= 97 && ascii <= 122) {
        alert("Q1 Result: Input is a LOWERCASE letter.");
    } else {
        alert("Q1 Result: Input is neither number nor English letter.");
    }
} else {
    alert("Q1 Result: Please enter exactly one character.");
}

// Question 2:
var int1 = parseInt(prompt("Q2: Enter first integer:"), 10);
var int2 = parseInt(prompt("Q2: Enter second integer:"), 10);

if (Number.isNaN(int1) || Number.isNaN(int2)) {
    alert("Q2 Result: Please enter valid integers.");
} else if (int1 > int2) {
    alert("Q2 Result: Larger number is " + int1);
} else if (int2 > int1) {
    alert("Q2 Result: Larger number is " + int2);
} else {
    alert("Q2 Result: Both numbers are equal.");
}

// Question 3:
var num = Number(prompt("Q3: Enter a number:"));

if (Number.isNaN(num)) {
    alert("Q3 Result: Please enter a valid number.");
} else if (num > 0) {
    alert("Q3 Result: Number is POSITIVE.");
} else if (num < 0) {
    alert("Q3 Result: Number is NEGATIVE.");
} else {
    alert("Q3 Result: Number is ZERO.");
}

// Question 4:
function isVowel(ch) {
    return "aeiou".includes(ch.toLowerCase());
}

var vowelInput = prompt("Q4: Enter one character:");

if (vowelInput && vowelInput.length === 1) {
    alert("Q4 Result: " + isVowel(vowelInput));
} else {
    alert("Q4 Result: Please enter exactly one character.");
}

// Question 5:
var correctPassword = "js12345";
var userPassword = prompt("Q5: Enter your password:");

if (!userPassword) {
    alert("Q5 Result: Please enter your password.");
} else if (userPassword === correctPassword) {
    alert("Q5 Result: Correct! The password you entered matches the original password.");
} else {
    alert("Q5 Result: Incorrect password.");
}

// Question 6:
var greeting;
var hour = 13;

if (hour < 18) {
    greeting = "Good day";
} else {
    greeting = "Good evening";
}

alert("Q6 Result: " + greeting);

// Question 7:
var time24 = parseInt(prompt("Q7: Enter time in 24-hour format (e.g., 1900):"), 10);

if (Number.isNaN(time24) || time24 < 0 || time24 > 2359) {
    alert("Q7 Result: Please enter valid time between 0000 and 2359.");
} else if (time24 >= 0 && time24 < 1200) {
    alert("Q7 Result: Good morning!");
} else if (time24 >= 1200 && time24 < 1700) {
    alert("Q7 Result: Good afternoon!");
} else if (time24 >= 1700 && time24 < 2100) {
    alert("Q7 Result: Good evening!");
} else {
    alert("Q7 Result: Good night!");
}

// Question 8: Calculate Discount Based on Shopping Amount
var shoppingAmount = +prompt("Enter your shopping amount:");

if (Number.isNaN(shoppingAmount) || shoppingAmount < 0) {
    alert("Please enter a valid shopping amount.");
} else if (shoppingAmount >= 10000) {
    var discount = shoppingAmount * 0.10;
    alert("You get a 10% discount of " + discount + ". Final amount: " + (shoppingAmount - discount));
} else if (shoppingAmount >= 5000) {
    var discount = shoppingAmount * 0.05;
    alert("You get a 5% discount of " + discount + ". Final amount: " + (shoppingAmount - discount));
} else {
    alert("You get no discount. Final amount: " + shoppingAmount);
}
