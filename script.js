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
    let values = getValues()
    let num1 = (typeof (values[0]) == "number" && values[0] != NaN) ? values[0] : 1
    let num2 = (typeof (values[2]) == "number" && values[2] != NaN) ? values[2] : 1
    let operate = values[1]
    if (operate == "+") {
        add(num1, num2)
    }
    else if (operate == "-") {
        subtract(num1, num2)
    }
    else if (operate == "*") {
        multiply(num1, num2)
    }
    else {
        divide(num1, num2)
    }
}

document.addEventListener("DOMContentLoaded", () => {
    populate(10,".numbers")
    populate(5,".operators",["+","-","x","/"])
})

function populate(num,cssClass,values = undefined){
    for (let index = 1; index < num; index++) {
        const div = document.createElement("div")
        div.classList.add("outerDivOfBtns")
        const p = document.createElement("p")
        p.classList.add("pOfBtns")
        p.innerText = values == undefined ? index : values[index - 1]
        div.append(p)
        document.querySelector(cssClass).append(div)
    }
}

function powerHouse(){
    let btns = document.querySelector(".btns")
    btns.addEventListener("click",(e)=>{
        if (e.target.classList.contains("pOfBtns")){
            checkIfNumberOrOperator(e.target.innerText)
        }
    })
}


function checkIfNumberOrOperator(charArray){
    let nums = []
}