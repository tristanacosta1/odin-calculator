let operator = "";
let numberOne = "0";
let numberTwo = "";

function add(numberOne, numberTwo) {
    return numberOne + numberTwo;
}

function subtract(numberOne, numberTwo) {
    return numberOne - numberTwo;
}

function multiply(numberOne, numberTwo) {
    return numberOne * numberTwo;
}

function divide(numberOne, numberTwo) {
    return numberOne / numberTwo;
}

function operate(operator, numberOne, numberTwo) {
    switch(operator) {
        case "+":
            add(numberOne, numberTwo);
            break;

        case "-":
            subtract(numberOne, numberTwo);
            break;

        case "*":
            multiply(numberOne, numberTwo);
            break;

        case "/":
            divide(numberOne, numberTwo);
            break;
    }
}

function setNumberOne(number) {
    if (numberOne === "0") {
        numberOne = number;
        return numberOne;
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
        if (operator === "") {
            display.textContent += operator = operatorButton.textContent;
        }else {
            display.textContent = display.textContent.slice(0, -1);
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
        if (operator === ""){
            display.textContent = setNumberOne(button.textContent);
        } else {

            display.textContent += setNumberTwo(button.textContent);
        }
        
    });
});





