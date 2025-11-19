document.addEventListener('DOMContentLoaded', () => {
  console.log("Calculator JS is loaded");

  //Get the display element
  const display = document.querySelector('.calculator-screen');
  console.log("Display element is:", display);

  //Set up the display value
  let displayValue = '0';
  display.value = displayValue;

  let firstOperand = null;          // stores the first number
  let operator = null;              // stores the chosen operator (+, -, *, /)
  let waitingForSecondOperand = false; // tells us when to start a new number

  // Find the container that holds all the buttons
  const keys = document.querySelector('.calculator-keys');

  keys.addEventListener('click', (event) => {
    const target = event.target;

    if (!target.matches('button')) {
      return;
    }

    const value = target.value;
    console.log("Clicked:", value);

    if (!isNaN(value)) {
      // It's a number (0–9)
      inputDigit(value);
      updateDisplay();
    }

    if (target.classList.contains('all-clear')) {
      resetCalculator();
      updateDisplay();
      return;
    }

    if (target.classList.contains('operator')) {
      handleOperator(value);
      updateDisplay();
      return;
    }


  });

  function updateDisplay() {
    display.value = displayValue;
  }

  function inputDigit(digit) {
    if (waitingForSecondOperand) {
      // start a fresh number
      displayValue = digit;
      waitingForSecondOperand = false;
    } else {
      if (displayValue === '0') {
        displayValue = digit;
      } else {
        displayValue = displayValue + digit;
      }
    }
  }

  function resetCalculator() {
    displayValue = '0';
    firstOperand = null;
    operator = null;
    waitingForSecondOperand = false;
  }

  function handleOperator(nextOperator) {
    const inputValue = parseFloat(displayValue); // turn "12" into 12

    // Case 1: first operator press
    if (firstOperand === null && !isNaN(inputValue)) {
      firstOperand = inputValue;
    }
    // Case 2: there is already an operator and we just entered second operand
    else if (operator && !waitingForSecondOperand) {
      const result = performCalculation(firstOperand, inputValue, operator);
      displayValue = String(result);
      firstOperand = result;
    }

    // Set flag so the next digit starts a new number
    waitingForSecondOperand = true;

    // If the button was '=', we want to "finish" the operation
    if (nextOperator === '=') {
      operator = null;  // clear the operator
    } else {
      operator = nextOperator; // store +, -, *, or /
    }
  }

  function performCalculation(first, second, op) {
    if (op === '+') {
      return first + second;
    }
    if (op === '-') {
      return first - second;
    }
    if (op === '*') {
      return first * second;
    }
    if (op === '/') {
      return first / second;
    }
    return second; // fallback (shouldn't really happen)
  }


});

