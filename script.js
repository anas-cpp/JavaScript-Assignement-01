// Chapter 01



// Question 01

// alert("Welcome To My Website")

// Question 02

// alert("Error : Please Enter A Valid Password")

// Question 03

// alert("Welcome To JS Land..\nHappy Coding")

// Question 04

// alert("Welcome To JS Land")
// alert("Happy Coding")

// Question 05

// console.log("Hello...I can run JS through my web browser's console");

// Question 07

// Body (after your page’s HTML) 




// Chapter 02




// Question 01

// var username;

// Question 02

// var myName = "Anas Hussain";

// Question 03

// var a = "Hello World"
// alert(a)

// Question 04


// var studentName = "Anas Hussain";
// var age = 16;
// var grade = "10th Class";
// var school = "ABC High School";
// var city = "Karachi";

// alert(studentName);
// alert(age);
// alert(grade);
// alert(school);
// alert(city);

// Question 05

// alert("PIZZA\nPIZZ\nPIZ\nPI\nP")

// Question 06

// var email = "talktoanas91@gmail.com"
// alert("My Email Address Is " + email)

// Question 07

// var book =  "A Smarter Way To Learn JavaScript"
// alert("I Am Trying To Learn From The " + book)

// Question 08

// document.write("Yah! I can write HTML content through JavaScript")

// Question 09

// var symbol = "▬▬▬▬▬▬▬▬▬ஜ۩۞۩ஜ▬▬▬▬▬▬▬▬▬"
// document.write(symbol)
// alert(symbol)




// Chapter 03



// Question 01

// var age = "16 Years Old";
// alert("I Am " +age);

// Question 02

// var visits = localStorage.getItem("visitCount");
// if (visits === null) {
//     visits = 0;
// }
// visits++;
// localStorage.setItem("visitCount", visits);
// document.write("<h2>You have visited this site " + visits + " times</h2>");

// Question 03

// var birthYear = 2008
// document.write("My Birth Year Is " + birthYear)

// Question 04

// var visitorName = "John Doe";
// var productTitle = "T-shirt(s)";
// var quantity = 5;

// document.write(visitorName + " ordered " + quantity + " " + productTitle + " on XYZ Clothing store");




// Chapter 04



// Question 01

// var name = "Anas", age = 16, city = "Karachi";

// Question 02

// var userName;
// var user_age;
// var $price;
// var firstName;
// var myVar123;

// var 123name;
// var user-name;
// var var;
// var my var;
// var @home;

// QUestion 03

// document.write("<h1>Rules for naming JS variables<\h1>\n\n\n")
// document.write("Variable names can only contain letters, numbers, $ and _. : For example $my_1stVariable<br>")
// document.write("Variables must begin with a letter , $ or _. : For example $name, _name or name<br>")
// document.write("Variable names are case sensitive<br>")
// document.write("Variable names should not be JS Keywords<br>")




// Chapter 05



// Question 01

// var num1 = 5;
// var num2 = 7;
// var sum = num1 + num2;
// document.write("Sum of " + num1 + " and " + num2 + " is " + sum);

// Question 02

// var num1 = 10;
// var num2 = 3;
// var sum = num1 + num2;
// var difference = num1 - num2;
// var product = num1 * num2;
// var quotient = num1 / num2;
// var modulus = num1 % num2;
// document.write("Sum of " + num1 + " and " + num2 + " is " + sum + "<br>");
// document.write("Difference of " + num1 + " and " + num2 + " is " + difference + "<br>");
// document.write("Product of " + num1 + " and " + num2 + " is " + product + "<br>");
// document.write("Quotient of " + num1 + " and " + num2 + " is " + quotient + "<br>");
// document.write("Modulus of " + num1 + " and " + num2 + " is " + modulus + "<br>");

// Question 03

// var myVar;
// document.write("Value after variable declaration is: " + myVar + "<br>");
// myVar = 5;
// document.write("Initial value: " + myVar + "<br>");
// myVar++;
// document.write("Value after increment is: " + myVar + "<br>");
// myVar = myVar + 7;
// document.write("Value after addition is: " + myVar + "<br>");
// myVar--;
// document.write("Value after decrement is: " + myVar + "<br>");
// var remainder = myVar % 3;
// document.write("The remainder is: " + remainder);

// Question 04

// var ticketPrice = 600;
// var totalCost = ticketPrice * 5;
// document.write("The cost of buying 5 tickets to a movie is " + totalCost + " PKR");

// Question 05

// var userInput = Number(prompt("Enter a number"));

// document.write(userInput, " x 1 = ", userInput * 1, "<br>",
//     userInput, " x 2 = ", userInput * 2, "<br>",
//     userInput, " x 3 = ", userInput * 3, "<br>",
//     userInput, " x 4 = ", userInput * 4, "<br>",
//     userInput, " x 5 = ", userInput * 5, "<br>",
//     userInput, " x 6 = ", userInput * 6, "<br>",
//     userInput, " x 7 = ", userInput * 7, "<br>",
//     userInput, " x 8 = ", userInput * 8, "<br>",
//     userInput, " x 9 = ", userInput * 9, "<br>",
//     userInput, " x 10 = ", userInput * 10, "<br>"
// );

// Question 06

// var celsiusTemp = prompt("celsius temperature");
// var FahrenheitTemp = prompt("Fahrenheit temperature");
// var convertF = (celsiusTemp * 9) / 5 + 32;
// var convertC = ((FahrenheitTemp - 32) * 5) / 9;
// console.log("Fahrenheit ", convertF);
// console.log("Celsius ", convertC);

// Question 07

// var priceItem1 = 650;
// var priceItem2 = 100;
// var quantityItem1 = 3;
// var quantityItem2 = 7;
// var shippingCharges = 100;
// var totalCost = (priceItem1 * quantityItem1) + (priceItem2 * quantityItem2) + shippingCharges;
// document.write("<h1>Shopping Cart</h1>");
// document.write("Price of item 1 is " + priceItem1 + "<br>");
// document.write("Quantity of item 1 is " + quantityItem1 + "<br>");
// document.write("Price of item 2 is " + priceItem2 + "<br>");
// document.write("Quantity of item 2 is " + quantityItem2 + "<br>");
// document.write("Shipping Charges " + shippingCharges + "<br><br>");
// document.write("Total cost of your order is " + totalCost + " PKR");

// Question 08

// var totalMarks = 500;
// var marksObtained = 420;
// var percentage = (marksObtained / totalMarks) * 100;
// document.write("<h1>Marks Sheet</h1>");
// document.write("Total Marks: " + totalMarks + "<br>");
// document.write("Marks Obtained: " + marksObtained + "<br>");
// document.write("Percentage: " + percentage + "%");

// Question 09

// var usDollars = 10;
// var saudiRiyals = 25;
// var totalPKR = (usDollars * 104.80) + (saudiRiyals * 28);
// document.write("<h1>Currency in PKR</h1>");
// document.write("Total Currency in PKR: " + totalPKR);

// Question 10

// var number = 2;
// var result = ((number + 5) * 10) / 2;
// document.write("Initial number: " + number + "<br>");
// document.write("Result after calculation: " + result);

// Question 11

// var currentYear = 2025;
// var birthYear = 2009;
// var age1 = currentYear - birthYear;
// var age2 = age1 - 1;
// document.write("<h1>Age Calculator</h1>");
// document.write("Current Year: " + currentYear + "<br>");
// document.write("Birth Year: " + birthYear + "<br>");
// document.write("They are either " + age2 + " or " + age1 + " years old.");

// Question 12

// var radius = 20;
// var pi = 3.142;
// var circumference = 2 * pi * radius;
// var area = pi * radius * radius;
// document.write("<h1>The Geometrizer</h1>");
// document.write("Radius of circle: " + radius + "<br>");
// document.write("The circumference is " + circumference + "<br>");
// document.write("The area is " + area);

// Question 13

// var favoriteSnack = "Chocolate Chip";
// var currentAge = 16;
// var maxAge = 70;
// var perDay = 2;
// var yearsRemaining = maxAge - currentAge;
// var totalSnacks = yearsRemaining * 365 * perDay;
// document.write("<h1>The Lifetime Supply Calculator</h1>");
// document.write("Favourite Snack: " + favoriteSnack + "<br>");
// document.write("Current Age: " + currentAge + "<br>");
// document.write("Estimated Maximum Age: " + maxAge + "<br>");
// document.write("Amount of snacks per day: " + perDay + "<br>");
// document.write("You will need " + totalSnacks + " " + favoriteSnack +
//     " to last you until the ripe old age of " + maxAge);




// Chapter 6 to 9




// Question 01

// var a = 10;
// document.write("Result:<br>");
// document.write("The value of a is: " + a + "<br><br>");
// document.write("The value of ++a is: " + (++a) + "<br>");
// document.write("Now the value of a is: " + a + "<br><br>");
// document.write("The value of a++ is: " + (a++) + "<br>");
// document.write("Now the value of a is: " + a + "<br><br>");
// document.write("The value of --a is: " + (--a) + "<br>");
// document.write("Now the value of a is: " + a + "<br><br>");
// document.write("The value of a-- is: " + (a--) + "<br>");
// document.write("Now the value of a is: " + a + "<br>");

// Question 02

// var a = 2, b = 1;
// document.write("<h2>Initial values</h2>");
// document.write("a = " + a + ", b = " + b + "<br><br>");
// var step1 = --a;
// document.write("After --a: a = " + a + ", value = " + step1 + "<br>");
// var step2 = step1 - --b;
// document.write("After --a - --b: b = " + b + ", result = " + step2 + "<br>");
// var step3 = step2 + ++b;
// document.write("After --a - --b + ++b: b = " + b + ", result = " + step3 + "<br>");
// var step4 = step3 + b--;
// document.write("After --a - --b + ++b + b--: b = " + b + ", result = " + step4 + "<br><br>");
// document.write("<h3>Final Values:</h3>");
// document.write("a = " + a + "<br>");
// document.write("b = " + b + "<br>");
// document.write("result = " + step4 + "<br>");

// Question 03

// var name = prompt("Please enter your name:");
// document.write("Hello " + name + "! Welcome to JavaScript.");

// Question 04

// var number = prompt("Enter a number for multiplication table:", "5");
// if (number === null || number === "" || isNaN(number)) {
//     number = 5;
// } else {
//     number = Number(number);
// }
// document.write("<h2>Multiplication Table of " + number + "</h2>");
// for (var i = 1; i <= 10; i++) {
//     document.write(number + " x " + i + " = " + (number * i) + "<br>");
// }

// Question 05

// var sub1 = prompt("Enter first subject name:");
// var sub2 = prompt("Enter second subject name:");
// var sub3 = prompt("Enter third subject name:");
// var totalMarksEach = 100;
// var marks1 = +prompt("Enter obtained marks for " + sub1 + ":");
// var marks2 = +prompt("Enter obtained marks for " + sub2 + ":");
// var marks3 = +prompt("Enter obtained marks for " + sub3 + ":");
// var totalObtained = marks1 + marks2 + marks3;
// var totalMarks = totalMarksEach * 3;
// var percentage = (totalObtained / totalMarks) * 100;
// document.write("<h2>Marksheet</h2>");
// document.write("<table border='1' cellspacing='0' cellpadding='8'>");
// document.write("<tr><th>Subject</th><th>Total Marks</th><th>Obtained Marks</th><th>Percentage</th></tr>");
// document.write("<tr><td>" + sub1 + "</td><td>" + totalMarksEach + "</td><td>" + marks1 + "</td><td>" + (marks1 / totalMarksEach * 100).toFixed(2) + "%</td></tr>");
// document.write("<tr><td>" + sub2 + "</td><td>" + totalMarksEach + "</td><td>" + marks2 + "</td><td>" + (marks2 / totalMarksEach * 100).toFixed(2) + "%</td></tr>");
// document.write("<tr><td>" + sub3 + "</td><td>" + totalMarksEach + "</td><td>" + marks3 + "</td><td>" + (marks3 / totalMarksEach * 100).toFixed(2) + "%</td></tr>");
// document.write("<tr><th>Total</th><th>" + totalMarks + "</th><th>" + totalObtained + "</th><th>" + percentage.toFixed(2) + "%</th></tr>");
// document.write("</table>");