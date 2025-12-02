let manufacturer = "Dell";
let variable =null;

let laptop = {
    name: "hp",
    model: "omen",
    memory: 16,
    storage :  1024
};


console.log(laptop.model);

let students = ["Lekki" , "Ajah", "Sangotedo", 1 , null , {book: 2, class:"year1"}]
/*
addition +
subtraction -
multiplication *
division /
remiander%
increment ++
decrement --
*/

//Logical operators
/*
And &&
OR
Not
*/

//Comparisom operators
/*
Greater-than >
Lesser-than <
Greater than or Equals to >=
Lesser than or Equals to <=
Equals to ==
strictly equals to ===
Not eqals to !=
Strictly not equals to !==
*/

console.log(5!=="5")

//assignmet operators
/*
assign =
add and assign +=
subtract and assgin -=
multiply and assign *=
divide and assign /=
*/

/*let number = 40
number /= 10
console.log(number)

function Login(username, password){
 if (username=="Daniel" && password=="1234"){
    console.log("Login Successful")
 }else{
            console.log("Username or Password Incorrect")
        }
}

Login("Daniel",1234)
*/

for(let num =1 ; num<=10 ; num++){
    console.log(num)
}


let person ={
    name : "Dan",
    age : 20,
    height: 15
}
for (key in person){
    console.log(key + " : " + person[key])
}

class computer {
    constructor (name, type, storage, memory){
        this.name =name,
        this .type = type,
        this.storage = storage,
        this.memory = memory
    }
}

const laptop1 = new computer("Mackbook pro" , "pc" , 256 , 16)
const phone = new computer ("Samsung S25" , "Phone", 512 , 12)
console.log(phone)
console.log(laptop1)