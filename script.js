
const languageBtn = document.getElementById("languageBtn");
let sinhala = false;

languageBtn.addEventListener("click", () => {
  sinhala = !sinhala;

  document.getElementById("heading").textContent =
    sinhala ? "ඔබගේ සියලුම Tools එකම තැනකින්" :
    "All Your Tools in One Place";

  document.getElementById("description").textContent =
    sinhala ? "සියලු දෙනාටම නොමිලේ Online Tools." :
    "Free online tools for everyone.";

  languageBtn.textContent = sinhala ? "English" : "සිංහල";
});

// Search tools
const search = document.getElementById("search");

search.addEventListener("input", () => {
  const query = search.value.toLowerCase();

  document.querySelectorAll(".tool-card").forEach(card => {
    card.style.display =
      card.textContent.toLowerCase().includes(query)
      ? "block" : "none";
  });
});

// Word Counter
const wordText = document.getElementById("wordText");

wordText.addEventListener("input", () => {
  const text = wordText.value;

  const words = text.trim()
    ? text.trim().split(/\s+/).length
    : 0;

  document.getElementById("wordCount").textContent = words;
  document.getElementById("charCount").textContent = text.length;
  document.getElementById("noSpaceCount").textContent =
    text.replace(/\s/g, "").length;
});

// Clear button
document.getElementById("clearText").addEventListener("click", () => {
  wordText.value = "";
  wordText.dispatchEvent(new Event("input"));
});

// Calculator
const calcDisplay = document.getElementById("calcDisplay");

let firstNumber = null;
let operator = null;
let waitingForNumber = false;

document.querySelectorAll("[data-calc]").forEach(button => {
  button.addEventListener("click", () => {
    const value = button.dataset.calc;

    if (value === "clear") {
      calcDisplay.value = "0";
      firstNumber = null;
      operator = null;
      waitingForNumber = false;
      return;
    }

    if (value === "delete") {
      calcDisplay.value =
        calcDisplay.value.length > 1
          ? calcDisplay.value.slice(0, -1)
          : "0";
      return;
    }

    if (!isNaN(value)) {
      if (waitingForNumber || calcDisplay.value === "0") {
        calcDisplay.value = value;
        waitingForNumber = false;
      } else {
        calcDisplay.value += value;
      }
      return;
    }

    if (value === ".") {
      if (waitingForNumber) {
        calcDisplay.value = "0.";
        waitingForNumber = false;
      } else if (!calcDisplay.value.includes(".")) {
        calcDisplay.value += ".";
      }
      return;
    }

    if (value === "equals") {
      if (operator === null || firstNumber === null) return;

      const secondNumber = Number(calcDisplay.value);
      let result;

      switch (operator) {
        case "+": result = firstNumber + secondNumber; break;
        case "-": result = firstNumber - secondNumber; break;
        case "*": result = firstNumber * secondNumber; break;
        case "/":
          if (secondNumber === 0) {
            calcDisplay.value = "Cannot divide by zero";
            firstNumber = null;
            operator = null;
            waitingForNumber = true;
            return;
          }
          result = firstNumber / secondNumber;
          break;
      }

      calcDisplay.value = String(Number(result.toPrecision(12)));
      firstNumber = null;
      operator = null;
      waitingForNumber = true;
      return;
    }

    firstNumber = Number(calcDisplay.value);
    operator = value;
    waitingForNumber = true;
  });
});
