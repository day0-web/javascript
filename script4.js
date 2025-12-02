const header = document.getElementById("heading");
const container = document.getElementById("container");
const a = document.getElementById("a");
const b = document.getElementById("b");
const btn = document.getElementById("btn");
const display = document.getElementById("display");
const nameInput = document.getElementById("name");


//header.innerHTML = "Welcome to Javascript";
//header.style.color = "blue"
header.style.textAlign = "center"
header.style.textDecoration = 'underline'

function calculate(){
    header.innerText = Number(a.value) + Number(b.value)
}

btn.onclick = calculate

function displayName(){
    name = nameInput.value
    display.InnerText = name
}

nameInput.onchange = displayName



//container.innerHTML = "<button>Login</button>"
