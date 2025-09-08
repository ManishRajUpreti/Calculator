let display = document.getElementById('display');

function appendValue(value) {
  if (display.value === "0") {
    display.value = value;
  } else {
    display.value += value;
  }
}

function clearDisplay() {
  display.value = "";
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    display.value = eval(display.value);
  } catch {
    display.value = "Error";
  }
}

// ✅ Keyboard Support
document.addEventListener("keydown", (event) => {
  const key = event.key;

  if (!isNaN(key)) {
    // Numbers (0-9)
    appendValue(key);
  } else if (["+", "-", "*", "/"].includes(key)) {
    // Operators
    appendValue(key);
  } else if (key === ".") {
    appendValue(".");
  } else if (key === "Enter" || key === "=") {
    // Enter or "=" → calculate
    event.preventDefault();
    calculate();
  } else if (key === "Backspace") {
    deleteLast();
  } else if (key.toLowerCase() === "c") {
    clearDisplay();
  }
});
