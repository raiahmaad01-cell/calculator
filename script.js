const display = document.getElementById('display');
const buttons = document.querySelectorAll('button');

let input = '';

function updateDisplay() {
  display.textContent = input || '0';
}

buttons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const value = btn.textContent;

    if (value === 'C') {
      input = '';
      updateDisplay();
    } else if (value === '=') {
      try {
        // basic safe evaluation
        input = Function('return ' + input)().toString();
        updateDisplay();
      } catch (err) {
        display.textContent = 'Error';
        input = '';
      }
    } else {
      input += value;
      updateDisplay();
    }
  });
});

// Keyboard support
document.addEventListener('keydown', (e) => {
  const allowed = '0123456789/*-+.';

  if (allowed.includes(e.key)) {
    input += e.key;
    updateDisplay();
  } else if (e.key === 'Enter') {
    try {
      input = Function('return ' + input)().toString();
      updateDisplay();
    } catch {
      display.textContent = 'Error';
      input = '';
    }
  } else if (e.key === 'Backspace') {
    input = input.slice(0, -1);
    updateDisplay();
  }
});