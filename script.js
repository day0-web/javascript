var name = "dan";
let gender = "male";
const age = 30;
console.log(name);
console.log(gender);
console.log(age);

//Data types

//string
console.log(typeof name);

//number
console.log(typeof age);

//boolean
let ismarried = false;
console.log(typeof ismarried);

//null
let city =null;
console.log(typeof city);

//undefined
let address
console.log(typeof address);

//bigint
let bignumber = 50n;
console.log(typeof bignumber);

//object
let car={
    brand: "bmw",
    mfd: "2019"
}
console.log(typeof car);

//array
let fruits = ["apple" , "banana" , "mango"]
console.log(typeof fruits);

//pascal case lettering
numberofstudents = 100;

//camel case
NumberOfStudents = 100;

//snake case
number_of_students = 100;

if (fruits.length > 0) {
    console.log("the fruits is not empty");
} else {
    console.log("the fruit array is empty");
}

let password= "123455"

if (password=="123455"){
    console.log("login successful");
} else {
    console.log("Login failed");
}    

let wifi =true;
let data = false;

if(wifi) {
    console.log("connected through wifi");
} else if (data) {
    console.log("connected through mobile data");
}else {
    console.log("no internet connection");
}

//funtions
function DisplayName() {
    console.log("My name is Dan");
}
DisplayName();


function add(a,b){
    return a + b;
}
console.log(add(5,2));


//arrow function
const greet = (name) => console.log("Hello " + name);

greet("Dan");

//ternary operator
let book = "shadow-slave";
book == "shadow-slave" ? console.log("I am reading shadow slave") : console.log("I am reading another book");

//for loop
for(x=0; x<=5; x++){
    console.log(x);
}

const colors = ["red", "green", "blue"];

//for of loop
for(color of colors){
    console.log(color)
}

//for in loop
for(color in colors){
    console.log(color)
}

let person = {
    name: "Dan",
    age: 30,
    city: "New York"
}
for(key in person){
    console.log(key +":"+person[key]);
}

//while loop
let number = 0;
while(number<5){
    console.log(number);
    number++;
}

//do while loop
let a=0;
do{
    console.log(a);
    a++;
}while(a<5);

const supercar = {
    brand: "Audi r8",
    year: 2024,
    isfastt: true,
    driving: ()=>{
        console.log("Moves at high speed");
    }
}
supercar.driving();
console.log(supercar.brand);

class Vehicle {
    constructor(name, type, mfd) {
        this.name = name;
        this.type = type;
        this.mfd = mfd;
    }
    drive = () => {
        console.log(this.name + " is driving");
    }
}


const bike = new Vehicle("Ducati", "Bike", 2020);
console.log(bike);
bike.drive()