let operator = "";
let numberOne = "0";
let numberTwo = "";
let result = false;
let error = false;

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

    if (operate === "/" && number2 === 0){
        error = true;
        return "ERROR!!!";
    }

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
    if (numberOne === "0" || result === true) {
        numberOne = number;
        result = false;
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

function ifFloat(value) {
    if (value % 1 !== 0 && typeof(value) !== "string") {
        return value.toFixed(2);
    } else {
        return value;
    }
}

let display = document.querySelector(".display");

let operators = document.querySelectorAll(".operator");

operators.forEach((operatorButton) => {
    operatorButton.addEventListener('click', () => {
        if (error) return;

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
     result = false;
     error = false;
});

let digits = document.querySelectorAll(".digits");
digits.forEach((button) => {
    button.addEventListener(`click`, () => {
        if (error) return;

        if (operator === ""){
            display.textContent = setNumberOne(button.textContent);
        } else {
            display.textContent += setNumberTwo(button.textContent);
        }
    });
});

let equal = document.querySelector(".equal");
equal.addEventListener('click', () => {
    result = true;
    if (numberOne === "0" || numberTwo === "") {
        return;
    } else {
        display.textContent = numberOne = ifFloat(operate(operator, numberOne, numberTwo));
    }
});




