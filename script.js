let display = document.getElementById('display');
let currentInput = '';
let operator = '';
let firstOperand = '';

function appendNumber(number) {
    if (currentInput.includes('.') && number === '.') return;
    currentInput += number;
    updateDisplay(currentInput);
}

function appendOperator(op) {
    if (currentInput === '' && firstOperand === '') return;
    if (currentInput !== '') {
        if (firstOperand === '') {
            firstOperand = currentInput;
        } else {
            calculate();
        }
    }
    operator = op;
    currentInput = '';
}

function calculate() {
    if (firstOperand === '' || currentInput === '' || operator === '') return;
    let result;
    const prev = parseFloat(firstOperand);
    const current = parseFloat(currentInput);

    switch (operator) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '*':
            result = prev * current;
            break;
        case '/':
            if (current === 0) {
                updateDisplay('Error');
                return;
            }
            result = prev / current;
            break;
        default:
            return;
    }
    updateDisplay(result);
    firstOperand = result;
    currentInput = '';
    operator = '';
}

function clearDisplay() {
    currentInput = '';
    operator = '';
    firstOperand = '';
    updateDisplay('0');
}

function deleteLast() {
    if (typeof currentInput === 'string' && currentInput.length > 0) {
        currentInput = currentInput.slice(0, -1);
        updateDisplay(currentInput === '' ? '0' : currentInput);
    }
}

function updateDisplay(value) {
    display.innerText = value;
}
