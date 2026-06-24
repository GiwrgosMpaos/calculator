const hLine = document.querySelector(".history-line");
const inLine = document.querySelector(".input-line");
const buttons = document.querySelectorAll(".calc-button");

let firstNumber = 0;
let operator = "";
let waitingForSecondNumber = false;
let gotResult = false;

function cleanDec(x) {
    let str = String(x);

    if (str.endsWith(".")) {
        str = str.slice(0, -1);
    }

    return str;
}

// Rounds away floating-point noise (0.1 + 0.2) and keeps the
// result short enough to fit the display.
function formatResult(value) {
    if (!isFinite(value)) {
        return "Error";
    }

    // Round to 10 significant digits, then drop trailing zeros.
    let rounded = parseFloat(value.toPrecision(10));

    return String(rounded);
}

function handleNumber(x) {

    if (gotResult) {
        inLine.value = x;
        gotResult = false;
        return;
    }

    if(waitingForSecondNumber) {
        inLine.value = x;
        waitingForSecondNumber = false;
    } else if (inLine.value === "0") {
        inLine.value = x;
    } else {
        inLine.value += x
    }
}

function handleDecimal() {
    if (waitingForSecondNumber) {
        inLine.value = "0.";
        waitingForSecondNumber = false;
        return;
    }

    if(gotResult) {
        if (!inLine.value.includes(".")) {
        inLine.value += ".";
        }

        gotResult = false;
        return;
    }

    if (!inLine.value.includes(".")) {
        inLine.value += ".";
    }
}

function handleClear() {
    inLine.value = "0";
    hLine.value = "";
    firstNumber = 0;
    operator = "";
    waitingForSecondNumber = false;
    gotResult = false;
}

function handleOperator(op) {

    if (waitingForSecondNumber) {
        operator = op;
        hLine.value = `${cleanDec(firstNumber)} ${op}`;
        return;
    }

    if (operator && !waitingForSecondNumber) {
        const secondNumber = inLine.value;
        const result = formatResult(calculate(firstNumber, operator, secondNumber));

        firstNumber = result;
        inLine.value = result;
        operator = op;
        waitingForSecondNumber = true;
        hLine.value = `${cleanDec(firstNumber)} ${op}`;
        return;
    }

    firstNumber = inLine.value;
    operator = op;
    waitingForSecondNumber = true;
    hLine.value = `${cleanDec(firstNumber)} ${op}`;
    inLine.value = "0";
}

function calculate(x,op,y) {
    let num1 = parseFloat(x);
    let num2 = parseFloat(y);

    if (op == "+") {
        return num1 + num2;
    } else if (op == "-") {
        return num1 - num2;
    } else if (op == "/") {
        return num1 / num2;
    } else if (op == "x") {
        return num1 * num2;
    }
}

function handleResult() {
    if (!(operator == "")) {
        const secondNumber = inLine.value;
        inLine.value = formatResult(calculate(firstNumber,operator,secondNumber));
        hLine.value = `${firstNumber} ${operator} ${secondNumber} =`;
        operator = "";
        gotResult = true;
        flashDisplay();
    }
}

function handlePercent() {
    let num = parseFloat(inLine.value);
    inLine.value = formatResult(num / 100);
}

// Briefly highlights the result line so a new answer is noticeable.
function flashDisplay() {
    inLine.classList.remove("flash");
    // Force reflow so the animation can be retriggered back-to-back.
    void inLine.offsetWidth;
    inLine.classList.add("flash");
}

function dispatch(bValue) {
    if (!isNaN(bValue)) {
        handleNumber(bValue);
    } else if (bValue == ".") {
        handleDecimal();
    } else if (bValue == "CLEAR") {
        handleClear();
    } else if (bValue == "+") {
        handleOperator("+");
    } else if (bValue == "-") {
        handleOperator("-");
    } else if (bValue == "/") {
        handleOperator("/");
    } else if (bValue == "x") {
        handleOperator("x");
    } else if (bValue == "=") {
        handleResult();
    } else if (bValue == "%") {
        handlePercent();
    }
}

buttons.forEach((b)=> {
    b.addEventListener("click",()=>{
        dispatch(b.textContent);
    })
})

// Maps a keyboard key to the matching on-screen button value.
const keyMap = {
    "+": "+",
    "-": "-",
    "/": "/",
    "*": "x",
    "x": "x",
    ".": ".",
    "%": "%",
    "=": "=",
    "Enter": "=",
    "Escape": "CLEAR",
    "Backspace": "CLEAR",
    "Delete": "CLEAR",
};

document.addEventListener("keydown", (e) => {
    let value;

    if (e.key >= "0" && e.key <= "9") {
        value = e.key;
    } else if (keyMap[e.key] !== undefined) {
        value = keyMap[e.key];
    } else {
        return;
    }

    e.preventDefault();
    dispatch(value);

    // Mirror the click press animation on the matching button.
    const button = [...buttons].find((b) => b.textContent === value);
    if (button) {
        button.classList.add("pressed");
        setTimeout(() => button.classList.remove("pressed"), 120);
    }
});