let firstNumber = "";
let secondNumber = "";
let operator = "";
let isSecond = false;
const display = document.getElementById("display");
function appendNumber(num) {
    if (!isSecond) {
        firstNumber += num;
        display.innerText = firstNumber;
    } else {
        secondNumber += num;
        display.innerText = secondNumber;
    }
}
function setOperator(op) {
    if (firstNumber === "") return;
    operator = op;
    isSecond = true;
}
function calculate() {
    if (firstNumber === "" || secondNumber === "") return;

    let a = parseFloat(firstNumber);
    let b = parseFloat(secondNumber);
    let result;

    switch (operator) {
        case "+":
            result = a + b;
            break;
        case "-":
            result = a - b;
            break;
        case "*":
            result = a * b;
            break;
        case "/":
            result = b === 0 ? "Error" : a / b;
            break;
        default:
            return;
    }

    display.innerText = result;
    firstNumber = result.toString();
    secondNumber = "";
    isSecond = false;
}
function clearAll() {
    firstNumber = "";
    secondNumber = "";
    operator = "";
    isSecond = false;
    display.innerText = "0";
}
/* 🔹 KEYBOARD SUPPORT 🔹 */
document.addEventListener("keydown", function (e) {
    if (e.key >= "0" && e.key <= "9") {
        appendNumber(e.key);
    }
    if (["+", "-", "*", "/"].includes(e.key)) {
        setOperator(e.key);
    }
    if (e.key === "Enter") {
        calculate();
    }
    if (e.key === "Backspace") {
        if (!isSecond) {
            firstNumber = firstNumber.slice(0, -1);
            display.innerText = firstNumber || "0";
        } else {
            secondNumber = secondNumber.slice(0, -1);
            display.innerText = secondNumber || "0";
        }
    }
    if (e.key === "Escape") {
        clearAll();
    }
});