let firstNumber = "";
let operator = "";
let secondNumber = "";

const display = document.querySelector("#numbers-display");
const displayResult = document.querySelector("#result");
const keys = document.querySelectorAll(".key");
const clearAllBtn = document.querySelector("#all-clear-btn");
const clearEntityBtn = document.querySelector("#clear-entity-btn");
const equalsBtn = document.querySelector("#equals");

keys.forEach((key) => {
  const keyVal = key.dataset.key;

  key.addEventListener("click", () => {
    console.log("Hey", firstNumber);

    switch (keyVal) {
      case "+":
        calculateOrSetOperator(keyVal);
        break;
      case "-":
        calculateOrSetOperator(keyVal);
        break;

      case "*":
        calculateOrSetOperator(keyVal);
        break;

      case "/":
        calculateOrSetOperator(keyVal);
        break;

      case "%":
        calculateOrSetOperator(keyVal);
        break;

      default:
        operator === "" ? (firstNumber += keyVal) : (secondNumber += keyVal);
        break;
    }

    if (firstNumber.startsWith("0")) {
      firstNumber = "";
    } else if (secondNumber.startsWith("0")) {
      secondNumber = "";
    }

    if (firstNumber === "" && secondNumber === "") {
      operator = "";
    }

    display.textContent = `${firstNumber} ${operator} ${secondNumber}`;
  });
});

document.addEventListener("keydown", (event) => {
  const pressedKey = event.key;
  const numbers = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
  const parsedKey = parseInt(pressedKey);

  // Key numbers
  if (numbers.includes(parsedKey)) {
    document.querySelector(`[data-key="${pressedKey}"]`).click();
  }

  switch (pressedKey) {
    case "Enter":
      equalsBtn.click();
      break;
    case "Backspace":
      clearEntityBtn.click();
      break;
    case "Escape":
      clearAllBtn.click();
      break;
    case "+":
      document.querySelector("#plus").click();
      break;
    case "-":
      document.querySelector("#minus").click();
      break;
    case "/":
      document.querySelector("#divide").click();
      break;
    case "*":
      document.querySelector("#multiply").click();
      break;
  }
});

equalsBtn.addEventListener("click", () => {
  if (firstNumber !== "" && operator !== "" && secondNumber !== "") {
    calculateAndDisplay();
  } else {
    alert("Enter the right expression");
  }
});

clearAllBtn.addEventListener("click", () => {
  firstNumber = "";
  operator = "";
  secondNumber = "";
  display.textContent = null;
});

clearEntityBtn.addEventListener("click", () => {
  if (secondNumber !== "") {
    secondNumber = secondNumber.slice(0, -1);
  } else if (operator !== "") {
    operator = "";
  } else if (firstNumber !== "") {
    firstNumber = firstNumber.slice(0, -1);
  }

  display.textContent = `${firstNumber} ${operator} ${secondNumber}`;
});

function calculateOrSetOperator(key) {
  firstNumber !== "" && operator !== "" && secondNumber !== ""
    ? calculateAndDisplay(key)
    : (operator = key);
}

function calculateAndDisplay(oper) {
  const result = operate(firstNumber, operator, secondNumber);
  if (result === null || !Number.isFinite(result)) return;
  if (!Number.isInteger(result)) {
    result.toFixed(2);
  }
  const strResult = Number.isInteger(result)
    ? result.toString()
    : Number(result.toFixed(2)).toString();
  display.textContent = strResult;
  firstNumber = strResult;
  operator = oper ? oper : "";
  secondNumber = "";
}

function operate(num1, op, num2) {
  const firstNum = Number(num1);
  const secondNum = Number(num2);

  switch (op) {
    case "+":
      return firstNum + secondNum;
    case "-":
      return firstNum - secondNum;
    case "*":
      return firstNum * secondNum;
    case "/":
      if (secondNum === 0) {
        alert("You can't divide by 0");
        return null;
      }
      return firstNum / secondNum;
    default:
      alert("Missing or wrong operator");
      break;
  }
}
