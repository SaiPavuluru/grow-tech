// let arr1 = [1, 2];
// let arr2 = [1, 2];
// console.log(arr1 === arr2);

// let arr = [0, 1, 2, 3, 4, 5];
// let result = arr.slice(1, 4);
// console.log(result);

// console.log(typeof 56);
// console.log(typeof "sai");
// console.log(typeof null);
// console.log(typeof true);

// let a = 10;
// let b = 20;
// let c = a + b;
// console.log(c);
// let y = 20;
// let x = 10;

// console.log(x + y);
// console.log(x - y);
// console.log(x * y);
// console.log(x / y);
// console.log(x - y);
// console.log(x ** y);
// console.log(x % y);
// console.log(x++);
// console.log(y--);

// console.log((x = y));
// console.log((x += y));
// console.log((x -= y));
// console.log((x *= y));
// console.log((x /= y));
// console.log((x %= y));
// console.log((x **= y));

// console.log(x == y);
// console.log(x === y);
// console.log(x != y);
// console.log(x !== y);
// console.log(x > y);
// console.log(x < y);
// console.log(x >= y);
// console.log(x <= y);

// console.log(x && y);
// console.log(x || y);
// console.log(!x);
// let sai = Math.pow(x, y);
// console.log(sai);

// let x = (100 / 50) * 3;
// console.log(x);

// let x = 10;
// let y = 20;

// // console.log(x - y);

// console.log(false || (true && false));
// console.log(false || (true && true) || false);
// console.log((true && false) || true);
// console.log((true && false) || false);
// console.log(0 || "hi");
// console.log(null || 55);
// console.log("hi" || "hi");

// let num = 102;
// if (num % 2 == 0) {
//   console.log("number is even");
// } else {
//   console.log("number is odd");
// }

// const color = "orange";
// switch (color) {
//   case "blue":
//     console.log("color is blue");
//     break;
//   case "red":
//     console.log("color is red");
//     break;
//   case "pink":
//     console.log("color is pink");
//     break;
//   case "orange":
//     console.log("color is orange");
//     break;
//   case "red":
//     console.log("color is red");
//     break;
// }

// // let num = 100;
// // for (let i = 1; i <= num; i++) {
// //   console.log(i);
// // }
// const greet = function (name) {
//   return `hello well come ${name}`;
// };
// console.log(greet("sai"));

// const multiplediclaration = function (a, b) {
//   return a * b;
// };

// function Multipleoftwo(a, b) {
//   return a * b;
// }

// const MultipleDeclaration = function (a, b) {
//   return a * b;
// };

// const MultiByArrowFunctio = (a, b) => a * b;
// console.log(Multipleoftwo(2, 3));
// console.log(MultipleDeclaration(2, 3));
// console.log(MultiByArrowFunctio(2, 3));

// function intraduced(name, age) {
//   return `Hi this is ${name} and I am ${age} years old`;
// }
// console.log(intraduced("Jon", 28));

// function login(username, password) {
//   // Object storing valid user data
//   const users = {
//     admin: "1234",
//     john: "pass123",
//     user1: "abcd",
//   };

//   // Check if user exists
//   if (!(username in users)) {
//     return "User Not Found";
//   }

//   // Check if password matches
//   if (users[username] === password) {
//     return "LogIn Successfull";
//   } else {
//     return "Invalid Password or Usename - please enter Valid Credentials";
//   }
// }

// // Example usage
// console.log(login("admin", "1234")); // LogIn Successfull
// console.log(login("admin", "1111")); // Invalid Password or Usename
// console.log(login("unknown", "1234")); // User Not Found

// function login(username, password) {
//   // valid user data
//   let data = {
//     admin: "1234",
//   };

//   if (data[username] === undefined) {
//     return "User Not Found";
//   }

//   if (data[username] === password) {
//     return "LogIn Successfull";
//   } else {
//     return "Invalid Password or Usename - please enter Valid Credentials";
//   }
// }

// // Test
// console.log(login("admin", "1234"));
// console.log(login("admin", "1111"));
// console.log(login("user", "1234"));

// function sai(username, password) {
//   if (username !== "admin") {
//     return "User Not Found";
//   }

//   if (password === "1234") {
//     return "LogIn Successfull";
//   } else {
//     return "Invalid Password or Usename - please enter Valid information";
//   }
// }

// console.log(sai("admin", "1234"));
// console.log(sai("admin", "1111"));
// console.log(sai("user", "1234"));

// function dileep(username, password) {
//   if (username !== "admin") {
//     return "User Not Found";
//   }

//   if (password === "1234") {
//     return "LogIn Successfull";
//   } else {
//     return "Invalid Password or Usename - please enter Valid information";
//   }
// }

// console.log(dileep("admin", "1234"));
// console.log(dileep("admin", "1111"));
// console.log(dileep("user", "1234"));

// let fruits = ["apple", "orange"];
// fruits.push("Berry");
// console.log(fruits);

// let fruit = fruits.pop();
// console.log(fruits);

// fruits.push("Berry");
// console.log(fruits);

// fruits.slice("Berry");
// console.log(fruits);

// function sai() {
//   let secreate = console.log("sai dileep");
//   function sai() {
//     console.log(secreate);
//   }
//   return sai;
// }
// let mycloser = sai();
// mycloser();

// function OuterFunction() {
//   let secreate = "I am the secreate";
//   function InnerFunction() {
//     console.log(secreate);
//   }

//   return InnerFunction;
// }
// let Mycloser = OuterFunction();
// Mycloser();

// function claculate(a, b, operation) {
//   return operation(a, b);
// }
// function add(x, y) {
//   return x + y;
// }
// function mul(x, y) {
//   return x * y;
// }
// function mod(x, y) {
//   return x % y;
// }
// console.log(claculate(5, 5, add));
// console.log(claculate(5, 5, mul));

// const person = {
//   name: "Alice",
//   greet: function () {
//     console.log("Hello!");
//   },
// };

// person.greet();

// const student = {
//   name: "Abcd",
//   age: 25,
//   studentId: "STD001",
//   greet: function () {
//     console.log("hello " + this.name);
//     console.log("i am " + this.age);
//     console.log("my ID " + this.studentId);
//   },
// };
// student.name = "ARON";
// student.age = 28;
// student.New = "New Name";
// delete student.New;
// console.log(student.cource);
// console.log(student);

// console.log(Object.keys(student));
// console.log(Object.values(student));

// console.log(Object.entries(student));
// const users = [
//   { id: 1, name: "Yash", age: 25 },
//   { id: 2, name: "Wish", age: 29 },
//   { id: 3, name: "Rush", age: 22 },
//   { id: 4, name: "mahesh", age: 50 },
//   { id: 5, name: "Ramesh", age: 25 },
// ];
// const use = users.find((u) => u.age === 25);
// const user = users.findLast((u) => u.age === 25);
// const filter = users.filter((u) => u.age === 25);
// const map = users.map((id) => id.age == 25);
// console.log(user);
// console.log(use);
// console.log(map);

// let arr = [10, 25, 5, 80, 45];

// let largest = arr[0];

// for (let i = 1; i < arr.length; i++) {
//   if (arr[i] > largest) {
//     largest = arr[i];
//   }
// }

// console.log(largest);

// let arr = [10, 25, 5, 80, 45];

// let largest = 0;
// let secondLargest = 0;

// for (let i = 0; i < arr.length; i++) {
//   if (arr[i] > largest) {
//     secondLargest = largest;
//     largest = arr[i];
//   } else if (arr[i] > secondLargest && arr[i] != largest) {
//     secondLargest = arr[i];
//   }
// }

// console.log(secondLargest);

// let arr = [2, 3, 4, 5, 6, 7, 10, 11];

// for (let i = 0; i < arr.length; i++) {
//   let num = arr[i];
//   let isPrime = true;

//   if (num <= 1) {
//     isPrime = false;
//   }

//   for (let j = 2; j < num; j++) {
//     if (num % j === 0) {
//       isPrime = false;
//       break;
//     }
//   }

//   if (isPrime) {
//     console.log(num);
//   }
// }

// const student = {
//   name: "Sai",
//   age: 22,
//   branch: "CSE",
//   college: "ABC College",
// };

// const { name, ...restDetails } = student;

// console.log(name);
// console.log(restDetails);

function studentInfo({ name, ...details }) {
  console.log("Name:", name);
  console.log("Other Details:", details);
}

studentInfo({
  name: "Sai",
  age: 22,
  branch: "CSE",
  city: "Hyderabad",
});

let Sai = "One@gmail.com";
("Two@gmail.com");
("Three@gmail.com");
("One@gmail.com");
("Three@gmail.com");
console.log(Sai);
