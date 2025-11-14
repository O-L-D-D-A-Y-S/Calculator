let firstNum = ""
let secondNum = ""
let operator = undefined


function add(num1, num2) {
    return num1 + num2
}

function subtract(num1, num2) {
    return num1 - num2
}

function multiply(num1, num2) {
    return num1 * num2
}

function divide(num1, num2) {
    if (num2 == 0) {
        return 0
    }
    return num1 / num2
}

function getValues() {
    return [3, "+", 4]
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

function populate(num, cssClass,extraClass, values = undefined) {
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

function powerHouse(display,e) {
    let innerText = e
    if(operator == undefined){
        firstNum += innerText
        display.innerText = firstNum
    }
    else if(operator != undefined){
        secondNum += innerText
        display.innerText = secondNum
    }
    
}

function setOperator(display,e){
    let sign = e == "equal" ? undefined : e
    if (operator == undefined && firstNum.length != 0 && sign != undefined){
        operator = sign
        display.innerText = operator
    }
    else if(operator != undefined && firstNum.length != 0 && secondNum.length != 0){
        let result = operate()
        setVariables(result,sign)
        display.innerText = firstNum
    }
}

function setVariables(result,sign){
    firstNum = result
    secondNum = ""
    operator = sign == undefined ? undefined : sign
}


document.querySelector(".btns").addEventListener("click", (eventele) => {
    let display = document.querySelector(".displayText")
    let eletext = eventele.target.innerText
    if (eventele.target.classList.contains("numbers")) {
        powerHouse(display,eletext)
    }
    else if(eventele.target.classList.contains("op")){
        setOperator(display,eletext)
    }
    else if(eventele.target.classList.contains("equal")){
        setOperator(display,"equal")
    }
})



