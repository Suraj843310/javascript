//Artimatic operators
// let a = 5;
// let b = 2;
// console.log("a =", a, "& b =", b);
// console.log("a + b =", a + b);
// console.log("a - b =", a - b);
// console.log("a * b = ", a * b);
// console.log("a / b = ", a / b);
// console.log("a % b = ", a % b);
// console.log("a ** b = ", a ** b);//25

//unary operators
// let a = 5;
// let b = 2;

//console.log("a =", a, "& b =", b);

// console.log("a++ =", a++);
// console.log("++a =", ++a);
//console.log("--a =",a--);
//console.log("a-- =",--a); 

//console.log("a =", a);

//Asignment operators
// let a = 5;
// let b = 2;

// a +=4; // a = a + 4
// console.log("a =",a); //9

// a -=4; // a = a - 4
// console.log("a =",a); //1

// a *=4; // a = a * 4
// console.log("a =",a); //20

// a /=4; // a = a / 4
// console.log("a =",a); //1.25

// a %=4; // a = a % 4
// console.log("a =",a); //1 

//  a**=4; // a = a ** 4
// console.log("a =",a); //625

//Comparison Operators
// let a = 5;
// let b = 5;

// console.log(" a == b", a == b); //false
// console.log(" a != b", a != b); //true
// console.log(" a !== b", a !== b); //true
// console.log(" a === b", a === b); //false
// console.log(" 5 > 3", a > b); //true
//  console.log(" 5 < 3", a < b); //false
// console.log(" 5 <= 5", a <= b); //ture
//console.log(" 5 >= 5", a >= b); //ture


//Logical operators
// let a = 6;
// let b = 5;

// let cond1 = a > b ;
// let cond2 = a < b ;
// console.log("cond1 && cond2 = " , cond1 && cond2 );//false

// let a = 6;
// let b = 5;


//console.log("cond1 || cond2 = " , a < b || a > b );//true

//conditional statements
// let age =  18;
// if (age >= 18){
//     console.log(" you cann vote");
// }
// if(age < 18){
//     console.log("you cannote vote");
// }

// let mode = "dark";
// let color;

// if (mode === "dark"){
//     color = "black";   
// } else if (mode === "blue") {
//     color = "blue";
// } else if (mode === "pink"){
//     color = " pink";
// } else if (mode === "white"){
//     color = "white";
// }

// console.log(color);

// let's practice 1

// let num= prompt("enter a number:");

// if(num % 5 === 0){
//     console.log(num, " is multiple of 5");
// }else{
//     console.log(num, " is not multiple of 5");
// }

//practice no 2

// let score = 0 ;
// let grade;
// if (score >= 90 && score <= 100){
//     grade = "A";    
// }else if (score >= 70 && score <= 89){
//     grade = "B";
// }else if (score >= 60 && score <= 69){
//     grade = "c";
// }else if(score >= 50 && score <= 59){
//     grade = "D";
// }else if(score >= 0 && score <= 49){
//     grade = "F";
// }

// console.log("according to your scores, your grade is", grade);

//calculater sun of 1 to 10
// let sum = 0 ;
// let n = 10;
//  for(let i = 1 ; i <=n ; i++){
//     sum = sum + i;
//  }
//  console.log("sum = ", sum);
//  console.log("loop has ended");

// print 1 to 5
// for (let i = 1 ; i <= 20 ; i++){
//     console.log("i =", i);
// }

// do while loop
// let i = 1 ;
// do{
//     console.log("i=",i);
//     i++
// }while (i <= 5);

// for of loop
// let str = "Javascript";

// let size = 0;
// for (let value of str){
//     console.log("value=", value);
//     size++;
// } 
// console.log("string size =", size)//10

// for of loop
// let student ={
//     name:"Manisha kamat",
//     age : 18,
//     cgpa: 8.5,
//     ispass: true,

// };
// for(let key in student){
//     console.log("key=", key,"value",student[key]);
// }

// pratice 2 
//print 0 to 100
// for (let num = 0; num <=100; num++){
//     if (num % 2 == 0){
//         // even number
//         console.log("num =", num);
//     }

// }
// for (let num = 0; num <=100; num++){
//     if (num % 2 !== 0){
//         // odd number 
//         console.log("num =", num);
//     }

// }
//practice 3
// let gamenum = 35;
// let usernum = prompt("guess the game number :");
// while(usernum != gamenum){
//    usernum = prompt("you entered wrong number.guss again:");

// }
// console.log("congratulation,you entered the right number");

// //strings
// let obj ={
//     item: "pen",
//     price: 10,
// };

// console.log("the cost of",obj.item,"is",obj.price);

//Template literals
// let specialstring = 'This is a Template literals ${1+2+3};
//  console.log(typeof specialstring);

// console.log("suraj\tmanisha");

//uppercase
// let str = "apna college";
// let newstr =str.toUpperCase();
// console.log(str);
// console.log(newstr);

//lowercase
// let str = "apna college";
// str =str.toLowerCase();
// console.log(str);

// let str ="0123456789";
// console.log(str.slice(9.0));

// str1.concat(str2)
// let str1="suraj";
// let str2="manisha"

// let res =(str1.concat(str2));
// console.log(res);

// replace
// let str = "hello";
// console.log(str.replace("hell","lond"));

// let's practice 
// let FullName=prompt("enter your fullname without space");
// let username ="@" +FullName + FullName.length;
// console.log(username);

//Array 

// Create an array of fruits
// let fruits = ['apple', 'banana', 'mango', 'orange,'];

// // Access elements
// console.log(fruits[3]);  // Output: apple
// console.log(fruits[2]);  // Output: mango

// // Add a new item
// fruits.push('grape');

// // Get length of array
// console.log(fruits.length);  // Output: 5

// let marks =[10,11,12,13,14,15];
// console.log(marks);
// console.log(marks.length)// property

//  let fruit=["paniapple","lychee","apple","grape"];
//      console.log(fruit);
//      console.log(fruit.lenght);

// A simple alert popup
//let name= prompt("Welcome to Diwali celebrations!");
//console.log(diwali);

// let cities = ["mumbai","pune","delhi","hyderbad","patna"];
// for(let city of cities){
//     console.log(city.toUpperCase());
// }

//alert("Hello , World");

// let a = 5;
// let b = 10;
// console.log(a * b);

//let name=prompt("message"

//let's practice 

//  let marks = [85, 97, 44, 37, 76, 60];
//  let sum = 0;for (let val of marks){
//     sum += val;
//  }
//  let avg = sum / marks.length;
//  console.log('avg marks of the class = ${avg}');

// let items =[250, 645, 300, 900, 50]; 

//  let idx = 0;
//  for(let val of items){
//     console.log('value at index ${i} = ${val}');
//     let offer = val /10;
//     items[i] = items[i] - offer;
//     console.log('value after offer = ${val}');
//     i++;
// }
//  for(let i=0;i < items.length; i++) {  
//  let offer = items[i] / 10;
//  }

//Arry method push 
// let fruits = ["apple", "banana", "graph","orange"];

// fruits.push("paniapple","mango","stowrybeery");

// console.log(fruits);

//let fruits = ["apple", "banana", "graph","orange"];

// console.log(fruits);
// let delecteditems = fruits.pop();
// console.log(fruits);

// console.log("delected",delecteditems);
// let marks =[66,77,99,44];
// console.log(marks);
// console.log(marks.toString());
// console.log(marks);

// let marvelHeroes = ["thor", "spiderman","iroman"];
// let dcHeroes = ["superman","batman"];
// let indianHeroes =["saktiman","krish"];
// let heroes = marvelHeroes.concat(dcHeroes,indianHeroes);
// console.log(heroes);

// let marvelHeroes = ["thor", "spiderman","ironman","antman"];

// console.log(marvelHeroes);
// console.log(marvelHeroes.slice(1,3));

//let items = [250, 645, 300, 900, 50];

// let i = 0;
// for (let val of items) {
//     console.log('value at index ${i} = ${val}');
//     let offer = val / 10;
//     items[i] = items[i] - offer;
//     console.log('value after offer = ${i}');
//     i++;
// }
// for(let i = 0; i < items.length; i++){
//     let offer = items[i] / 10;
//     items[i] -=offer;
// }
// console.log(items);

// console.log("Hi there!");
// console.log("I am excited to talk to you.");

// let bot;
// let botLocation;

// bot = "teacherBot";
// botLocation = "the universe";

// console.log("Allow me to introduce myself.");

// const botIntroduction = "My name is " + bot + ".";
// console.log(botIntroduction);

// const botLocationSentence = "I live in " + botLocation + ".";
// console.log(botLocationSentence);

// bot = "professorBot";

// const nicknameIntroduction = "My nickname is " + bot + ".";
// console.log(nicknameIntroduction);

// bot = "awesomeTeacherBot";

// const newNicknameGreeting = "I love my nickname but I wish people would call me " + bot + ".";
// console.log(newNicknameGreeting);

// const favoriteSubject = "Computer Science";

// const favoriteSubjectSentence = "My favorite subject is " + favoriteSubject + ".";
// console.log(favoriteSubjectSentence);

// console.log("Well, it was nice to talk to you. Have a nice day!");



//arrowfuntion 

// const arrowsum = (a,b)=>{
//     return a+b;

// }

// function countVowels(str){
//     let count = 0;
//     for (const char of str){
//         if(
//             char ==="a"||
//             char ==="e"||
//             char ==="i"||
//             char ==="o"||
//             char ==="u"||
//         '')  {
//             count++;
//         }
//     }

//     return count;
// }


// const countVow = (str) =>{
//      let count = 0;
//     for (const char of str){
//         if(
//             char ==="a"||
//             char ==="e"||
//             char ==="i"||
//             char ==="o"||
//             char ==="u"||
//         '')  {
//             count++;
//         }
//     }

//     return count;
// }

//forEach loop
// let arr = [1,2,3,4,5];
// arr.forEach(function printVal(val){
//     console.log(val);

// })

//let's practics
// let nums = [2,3,4,5,6];

// nums.forEach((num) => {
//     console.log(num*num*num);
// });
// let n = prompt("enter a number: ");

// let arr = [];

// for(let i=1; i<=n; i++){
//     arr[i-1] = i ;
// }
// console.log(arr);

// let sum = arr.reduce((res,curr)=>{
//     return res + curr;

// });


// console.dir(document.body.firstChild);

// let div= document.querySelector("div");
// console.dir(div);

// let h2 = document.querySelector("h2");

// console.dir(h2.innerText);

// h2.innerText = h2.innerText + "from apna college student";
// let divs = document.querySelectorAll(".box");
// let idx = 1;
// for(div of divs){
//     div.innerText = `new unique value ${idx}`;
//     idx++;
// }

// divs[0].innerText = "new suraj kamat 1";
// divs[1].innerText = "manisha + suraj";

// let div = document.querySelector("div");
// console.log(div);

// let id = div.getAttribute("id");
// console.log(id);

// let name = div.getAttribute("name");
// console.log(name);
// let type = div.getAttribute("type");
// console.log(type);

// let p = document.querySelector("p");
// console.log(p.setAttribute("class","new class")); 

// let div = document.querySelector("div");
// div.style.backgroundColor = "green";
// div.style.fontSize = "30px";

// div.innerText = "hello";
// div.style.color="white";
// div.stlyle.weight="200px";

// let newBtn = document.createElement("button")
// newBtn.innerText = "click me!";
// console.log(newBtn);

// let div = document.querySelector("div");
// div.before(newBtn);

//  
let newBtn = document.createElement("button");
newBtn.innerText = "click me!";

newBtn.style.backgroundColor = "red";
newBtn.style.color = "white";

document.querySelector("body").prepend(newBtn);

let para = document.querySelector("p");
