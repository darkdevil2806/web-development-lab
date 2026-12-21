// Get references to the input boxes and result display area
const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const resultBox = document.getElementById("result");

// Separate function for each arithmetic operation
function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  return a / b;
}

// Helper to show a result or error message inside the DOM
function showMessage(message, isError) {
  resultBox.textContent = message;
  if (isError) {
    resultBox.classList.add("error");
  } else {
    resultBox.classList.remove("error");
  }
}

// Helper to read and validate both inputs before calculating
function getInputs() {
  const firstText = num1Input.value.trim();
  const secondText = num2Input.value.trim();

  if (firstText === "" || secondText === "") {
    showMessage("Please enter both numbers.", true);
    return null;
  }

  return {
    a: Number(firstText),
    b: Number(secondText)
  };
}

// Attach click handlers with addEventListener() instead of inline onclick attributes
document.getElementById("addBtn").addEventListener("click", function () {
  const values = getInputs();
  if (values === null) {
    return;
  }
  showMessage("Result: " + add(values.a, values.b), false);
});

document.getElementById("subBtn").addEventListener("click", function () {
  const values = getInputs();
  if (values === null) {
    return;
  }
  showMessage("Result: " + subtract(values.a, values.b), false);
});

document.getElementById("mulBtn").addEventListener("click", function () {
  const values = getInputs();
  if (values === null) {
    return;
  }
  showMessage("Result: " + multiply(values.a, values.b), false);
});

document.getElementById("divBtn").addEventListener("click", function () {
  const values = getInputs();
  if (values === null) {
    return;
  }

  // Prevent division by zero using a conditional statement
  if (values.b === 0) {
    showMessage("Error: Cannot divide by zero.", true);
    return;
  }

  showMessage("Result: " + divide(values.a, values.b), false);
});
