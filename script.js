let operator = "";
let numberOne = "0";
let numberTwo = "";
let result = false;

function add(numOne, numTwo) {
    return numOne + numTwo;
}

function subtract(numOne, numTwo) {
    return numOne - numTwo;
}

function multiply(numOne, numTwo) {
    return numOne * numTwo;
}

function divide(numOne, numTwo) {
    return numOne / numTwo;
}

function operate(operate, numOne, numTwo) {
    numberTwo = "";
    operator = "";

    let number1 = Number(numOne);
    let number2 = Number(numTwo);

    switch(operate) {
        case "+":
            return add(number1, number2);

        case "-":
            return subtract(number1, number2);

        case "*":
            return multiply(number1, number2);

        case "/":
            return divide(number1, number2);
    }
}

function setNumberOne(number) {
    if (numberOne === "0") {
        numberOne = number;
        return numberOne;
    } else if (result === true) {
        result = false;
        return numberOne = number;
    } else {
        numberOne += number;
        return numberOne;
    }
}

function setNumberTwo(number) {
    if (numberTwo === "0") {
        numberTwo = number;
        return numberTwo;
    } else {
        numberTwo += number;
        return number;
    }
}

let display = document.querySelector(".display");

let operators = document.querySelectorAll(".operator");

operators.forEach((operatorButton) => {
    operatorButton.addEventListener('click', () => {
        if (operator !== "" && numberTwo !== ""){
            display.textContent = numberOne = operate(operator, numberOne, numberTwo);
            display.textContent += operator = operatorButton.textContent;
        } else if (operator !== "" && numberOne !== ""){
            display.textContent = display.textContent.slice(0, -1);
            display.textContent += operator = operatorButton.textContent;
        
        } else if (operator !== "") {
            display.textContent += operator = operatorButton.textContent;
        } else if (operator === "") {
            display.textContent += operator = operatorButton.textContent;
        }
    });
});

let allClear = document.querySelector(".all-clear")
allClear.addEventListener(`click`, () => {
     display.textContent = numberOne = "0";
     numberTwo = "0";
     operator = "";
});

let digits = document.querySelectorAll(".digits");
digits.forEach((button) => {
    button.addEventListener(`click`, () => {
        if (result === true){
            display.textContent = setNumberOne(button.textContent);
        }
        else if (operator === ""){
            display.textContent = setNumberOne(button.textContent);
        } else {
            display.textContent += setNumberTwo(button.textContent);
        }
    });
});

let equal = document.querySelector(".equal");
equal.addEventListener('click', () => {
    if (numberOne === "0") return;
    display.textContent = numberOne = operate(operator, numberOne, numberTwo);
    result = true;
});




