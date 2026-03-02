let current = '';
let equation = '';
const resDisplay = document.getElementById('result');
const eqDisplay = document.getElementById('equation');

// Tactile Sound Effect (Base64)
const clickAudio = new Audio("data:audio/wav;base64,UklGRl9vT19XQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YTtvT19vT19vT19vT19vT19vT19vT19vT19vT19vT19vT19vT19vT19vT19vT19vT19vT19vT19vT19vT19vT18=");

function playSound() {
    clickAudio.currentTime = 0;
    clickAudio.play();
}

// Attach sound to all buttons
document.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', playSound);
});

function appendNum(n) {
    if (current.length > 12) return;
    if (n === '.' && current.includes('.')) return;
    current += n;
    updateDisplay();
}

function appendOp(op) {
    if (current === '') return;
    equation = current + " " + op + " ";
    current = '';
    updateDisplay();
}

function clearAll() {
    current = '';
    equation = '';
    updateDisplay();
}

function backspace() {
    current = current.slice(0, -1);
    updateDisplay();
}

function updateDisplay() {
    resDisplay.innerText = current || '0';
    eqDisplay.innerText = equation;
}

function solve() {
    if (current === '' || equation === '') return;
    try {
        let formula = equation + current;
        let mathFormula = formula.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-');
        let result = eval(mathFormula);
        eqDisplay.innerText = formula + " =";
        resDisplay.innerText = Number.isInteger(result) ? result.toLocaleString() : parseFloat(result.toFixed(4));
        current = result.toString();
        equation = '';
    } catch (e) {
        resDisplay.innerText = "Error";
    }
}

// Anti-Inspect protection
document.addEventListener('contextmenu', e => e.preventDefault());