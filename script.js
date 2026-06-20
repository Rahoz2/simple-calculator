//
// console.log("hello world");
let number1 = [];
let number2 = [];
let operation;
let temp;
const showResult = document.querySelector(".result");
const operations = document.querySelector(".operations");
const numbers = document.querySelector(".numbers");
const equalOperation = document.querySelector(".equal");
const clear = document.querySelector(".clear");
const remove = document.querySelector(".remove");

clear.addEventListener("click", () => {
  number1 = [];
  number2 = [];
  operation = null;
  showResult.textContent = 0;
});

numbers.addEventListener("click", (e) => {
  const el = e.target;

  if (
    e.target.tagName !== "BUTTON" ||
    e.target.classList.contains("clear") ||
    e.target.classList.contains("remove")
  )
    return;

  if (!operation) {
    number1.push(+el.textContent);
    showResult.textContent = number1.join("");
  }
  if (operation) {
    number2.push(+e.target.textContent);

    showResult.textContent = `${number1.join("")}${temp}${number2.join("")}`;
  }
});

remove.addEventListener("click", () => {
  if (!operation) {
    number1.pop();
    showResult.textContent = number1.length ? number1.join("") : 0;
  } else if (number2.length) {
    number2.pop();
    showResult.textContent = number2.length
      ? `${number1.join("")}${temp}${number2.join("")}`
      : `${number1.join("")}${temp}`;
  } else {
    // operation chosen but no second number typed yet → remove the operation
    operation = undefined;
    temp = undefined;
    showResult.textContent = number1.length ? number1.join("") : 0;
  }
});

operations.addEventListener("click", function (e) {
  const el = e.target;

  if (
    e.target.tagName !== "BUTTON" ||
    e.target.classList.contains("equal") ||
    number2.length > 0
  )
    return;

  if (!number1.length)
    alert("Please select a number before selecting operation");

  operation = el.dataset.op;
  temp = el.textContent;
  showResult.textContent = `${number1.join("")}${temp}`;
});

equalOperation.addEventListener("click", (e) => {
  console.log(operation);
  if (!number1.length || !number2.length || !operation) return;

  switch (operation) {
    case "minus":
      showResult.textContent = +number1.join("") - +number2.join("");
      number1 = [+number1.join("") - +number2.join("")];
      number2 = [];
      operation = undefined;
      break;
    case "divide":
      showResult.textContent = +number1.join("") / +number2.join("");
      number1 = [+number1.join("") / +number2.join("")];
      number2 = [];
      operation = undefined;
      break;
    case "plus":
      showResult.textContent = +number1.join("") + +number2.join("");
      number1 = [+number1.join("") + +number2.join("")];
      number2 = [];
      operation = undefined;
      break;
    case "multiply":
      showResult.textContent = +number1.join("") * +number2.join("");
      number1 = [+number1.join("") * +number2.join("")];
      number2 = [];
      operation = undefined;
      break;
  }
});

// --- Keyboard support ---
const opKeyMap = {
  "+": "plus",
  "-": "minus",
  "*": "multiply",
  "/": "divide",
};

document.addEventListener("keydown", (e) => {
  const key = e.key;

  // digit keys 0-9
  if (key >= "0" && key <= "9") {
    const btn = [...numbers.querySelectorAll("button.number")].find(
      (b) => b.textContent === key,
    );
    if (btn) btn.click();
    return;
  }

  // operator keys + - * /
  if (opKeyMap[key]) {
    const btn = operations.querySelector(`[data-op="${opKeyMap[key]}"]`);
    if (btn) btn.click();
    return;
  }

  // Enter or = to evaluate
  if (key === "Enter" || key === "=") {
    e.preventDefault();
    equalOperation.click();
    return;
  }

  // Escape or C to clear
  if (key === "Escape" || key.toLowerCase() === "c") {
    clear.click();
    return;
  }

  // Backspace to remove
  if (key === "Backspace") {
    e.preventDefault();
    remove.click();
    return;
  }
});
