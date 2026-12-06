//DOM => Document OBject Model

//document

let heading = document.getElementById('title')
console.log(heading) //<h1 id="title">Hello</h1>

console.log(heading.id)
console.log(heading.textContent)

function changeText()
{
    heading.textContent = "Welcome to JavaScript Page"
}

let para1 = document.getElementById('msg_1')
console.log(para1)

console.log(para1.textContent)

let para2 = document.getElementsByClassName('ui_msg')
console.log(para2) //array

console.log(para2[0])
console.log(para2[1])

let loginButton = document.getElementsByTagName('button')
console.log(loginButton)

console.log(loginButton[0].textContent)

para2[1].innerHTML = "Hello Earth"

para2[1].textContent = "Hello Earth"

heading.style.color = "Blue"
heading.style.fontSize = "80px"

let input1 = document.getElementById('username')
let input2 = document.getElementById('password')

input1.style.borderColor = "Red"
input2.style.borderColor = "Red"

input1.setAttribute('placeholder', 'Enter  Username')
input2.setAttribute('placeholder', 'Enter Password')

let link = document.createElement('a')
document.body.append(link)

link.setAttribute('href', "https://www.google.com/")

link.textContent = "Google"