let firstNum = ""
let secondNum = ""
let operator = undefined
let state = [false,false,false]


function add(num1, num2) {
    return String(num1 + num2)
}

function subtract(num1, num2) {
    return String(num1 - num2)
}

function multiply(num1, num2) {
    return String(num1 * num2)
}

function divide(num1, num2) {
    if (num2 == 0) {
        return "Error"
    }
    return num1 / num2
}


function operate() {
    let firstNumCopy = Number(firstNum)
    let secondNumCopy = Number(secondNum)
    if (operator == "+") {
        return add(firstNumCopy, secondNumCopy)
    }
    else if (operator == "-") {
        return subtract(firstNumCopy, secondNumCopy)
    }
    else if (operator == "x") {
        return multiply(firstNumCopy, secondNumCopy)
    }
    else {
        return divide(firstNumCopy, secondNumCopy)
    }
}

document.addEventListener("DOMContentLoaded", () => {
    populate(10, ".numbers", "numbers")
    populate(5, ".operators", "op", ["+", "-", "x", "/"])
})

function populate(num, cssClass, extraClass, values = undefined) {
    for (let index = 1; index < num; index++) {
        const div = document.createElement("div")
        div.classList.add("outerDivOfBtns")
        const p = document.createElement("p")
        p.classList.add("pOfBtns")
        p.classList.add(extraClass)
        p.innerText = values == undefined ? index : values[index - 1]
        div.append(p)
        document.querySelector(cssClass).append(div)
    }
}

function powerHouse(display, e) {
    let innerText = e
    if (operator == undefined) {
        firstNum += innerText
        modifyState(0)
        display.innerText = firstNum
    }
    else if (operator != undefined) {
        secondNum += innerText
        modifyState(2)
        display.innerText = secondNum
    }

}

function setOperator(display, e) {
    let sign = e == "equal" ? undefined : e
    if (operator == undefined && firstNum.length != 0 && sign != undefined) {
        operator = sign
        modifyState(1)
        display.innerText = operator
    }
    else if (operator != undefined && firstNum.length != 0 && secondNum.length != 0) {
        let result = operate()
        if (result != "Error") {
            if(typeof result != "string"){
                result = result.toFixed(2)
            }
            setVariables(result, sign)
            modifyState(0)
            display.innerText = firstNum
        }
        else{
            clear(display,true)
        }

    }
}

function setVariables(result, sign) {
    firstNum = result
    secondNum = ""
    operator = sign == undefined ? undefined : sign
}


document.querySelector(".btns").addEventListener("click", (eventele) => {
    let display = document.querySelector(".displayText")
    let eletext = eventele.target.innerText
    if (eventele.target.classList.contains("numbers")) {
        powerHouse(display, eletext)
    }
    else if (eventele.target.classList.contains("op")) {
        setOperator(display, eletext)
    }
    else if (eventele.target.classList.contains("equal")) {
        setOperator(display, "equal")
    }
    else if (eventele.target.classList.contains("clear")) {
        clear(display)
    }
    else if(eventele.target.classList.contains("circle") || eventele.target.classList.contains("circle2")){
        back(display)
    }
})


function clear(display,errorFlag = false) {
    if (errorFlag) {
        display.innerText = "Error"
    }
    else {
        display.innerText = ""
    }
    modifyState(-1)
    firstNum = ""
    secondNum = ""
    operator = undefined
}

function back(display){
    let index = state.indexOf(true)
    if (index == 0 && firstNum.length != 0){
        firstNum = firstNum.slice(0,-1)
        display.innerText = firstNum
    }
    else if(index == 2 && secondNum.length != 0){
        secondNum = secondNum.slice(0,-1)
        display.innerText = secondNum
    }
    else if(index == 1 && operator != undefined){
        operator = undefined
        display.innerText = " "
    }
}

function modifyState(index){
    for(let i = 0;i<state.length;i++){
        if (i == index){
            state[i] = true
        }
        else{
            state[i] = false
        }
    }
}
