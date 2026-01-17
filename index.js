const box = document.getElementById("item")
const button = document.getElementById("change")

box.style.width = "300px"
box.style.height = "200px"
box.style.backgroundColor = "blue"

function changeColor () {
    let color = prompt ("Color write")
    box.style.backgroundColor = color

}

button.onclick = changeColor;

const sendBtn = document.getElementById("btn")
const result = document.getElementById("result")

function addElement() {
    let newElement = document.createElement("div")
    newElement.classList.add("block")

    result.appendChild(newElement)
    console.log(newElement);

}

sendBtn.onclick = addElement

const input = document.getElementById("input")
const checkBtn = document.getElementById("check")
const content = document.querySelector(".content")

function setTitle() {
    //alert(input.value)
    if(input.value == "0770") {
        content.innerHTML = "Bilain"
    } else if(input.value =="0700") {
        content.innerHTML = "O operator"
    } else if(input.value == "0550") {
        content.innerHTML = "Mega com"
    }
    

    input.value = ""

    
}

checkBtn.onclick = setTitle