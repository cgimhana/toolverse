"use strict";

// LANGUAGE SETTINGS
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

  document.getElementById("wordTitle").textContent =
    sinhala ? "වචන ගණකය" : "Word Counter";

  document.getElementById("wordDescription").textContent =
    sinhala ? "වචන සහ අකුරු ගණන් කරන්න." :
    "Count words and characters.";

  document.getElementById("calcTitle").textContent =
    sinhala ? "ගණක යන්ත්‍රය" : "Calculator";

  document.getElementById("calcDescription").textContent =
    sinhala ? "පහසුවෙන් ගණනය කරන්න." :
    "Calculate numbers easily.";

  document.getElementById("imageTitle").textContent =
    sinhala ? "පින්තූර ප්‍රමාණය අඩු කිරීම" : "Image Compressor";

  document.getElementById("imageDescription").textContent =
    sinhala ? "පින්තූරයේ ගොනු ප්‍රමාණය අඩු කරන්න." :
    "Reduce image file size.";

  document.getElementById("search").placeholder =
    sinhala ? "Tools සොයන්න..." : "Search tools...";

  document.getElementById("wordText").placeholder =
    sinhala ? "මෙතැන ඔබගේ Text එක ලියන්න..." :
    "Type or paste your text here...";

  document.getElementById("clearText").textContent =
    sinhala ? "මකන්න" : "Clear Text";

  document.getElementById("imageInput").previousElementSibling.textContent =
    sinhala ? "පින්තූරයක් තෝරන්න" : "Choose an Image";

  document.getElementById("compressBtn").textContent =
    sinhala ? "පින්තූරය සම්පීඩනය කරන්න" : "Compress Image";

  document.querySelector(".download-btn").textContent =
    sinhala ? "පින්තූරය බාගන්න" : "Download Image";

  document.getElementById("languageBtn").textContent =
    sinhala ? "English" : "සිංහල";
});


// TOOL SEARCH
const searchInput = document.getElementById("search");
const toolCards = document.querySelectorAll(".tool-card");
const noResults = document.getElementById("noResults");

searchInput.addEventListener("input", () => {
  const query = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  toolCards.forEach(card => {
    const matches = card.textContent.toLowerCase().includes(query);

    card.hidden = !matches;

    if (matches) visibleCount++;
  });

  noResults.hidden = visibleCount !== 0;
});


// WORD COUNTER
const wordText = document.getElementById("wordText");

function updateCounter() {
  const text = wordText.value;

  const words = text.trim()
    ? text.trim().split(/\s+/u).length
    : 0;

  document.getElementById("wordCount").textContent = words;

  document.getElementById("charCount").textContent =
    text.length;

  document.getElementById("noSpaceCount").textContent =
    [...text].filter(char => !/\s/u.test(char)).length;
}

wordText.addEventListener("input", updateCounter);

document.getElementById("clearText").addEventListener("click", () => {
  wordText.value = "";
  updateCounter();
});


// CALCULATOR
const display = document.getElementById("calcDisplay");

let firstNumber = null;
let operator = null;
let waitingForNumber = false;

document.querySelectorAll("[data-calc]").forEach(button => {
  button.addEventListener("click", () => {
    const value = button.dataset.calc;

    if (value === "clear") {
      display.value = "0";
      firstNumber = null;
      operator = null;
      waitingForNumber = false;
      return;
    }

    if (value === "delete") {
      if (!waitingForNumber) {
        display.value = display.value.length > 1
          ? display.value.slice(0, -1)
          : "0";
      }
      return;
    }

    if (/^\d$/.test(value)) {
      if (waitingForNumber || display.value === "0") {
        display.value = value;
        waitingForNumber = false;
      } else {
        display.value += value;
      }
      return;
    }

    if (value === ".") {
      if (waitingForNumber) {
        display.value = "0.";
        waitingForNumber = false;
      } else if (!display.value.includes(".")) {
        display.value += ".";
      }
      return;
    }

    if (value === "equals") {
      if (operator === null || firstNumber === null) return;

      const secondNumber = Number(display.value);
      let result;

      switch (operator) {
        case "+":
          result = firstNumber + secondNumber;
          break;

        case "-":
          result = firstNumber - secondNumber;
          break;

        case "*":
          result = firstNumber * secondNumber;
          break;

        case "/":
          if (secondNumber === 0) {
            display.value = "Cannot divide by zero";
            firstNumber = null;
            operator = null;
            waitingForNumber = true;
            return;
          }

          result = firstNumber / secondNumber;
          break;
      }

      display.value = String(Number(result.toPrecision(12)));

      firstNumber = null;
      operator = null;
      waitingForNumber = true;
      return;
    }

    firstNumber = Number(display.value);
    operator = value;
    waitingForNumber = true;
  });
});


// IMAGE COMPRESSOR
const imageInput = document.getElementById("imageInput");
const previewArea = document.getElementById("imagePreviewArea");
const imagePreview = document.getElementById("imagePreview");
const qualityInput = document.getElementById("quality");
const qualityValue = document.getElementById("qualityValue");
const compressBtn = document.getElementById("compressBtn");
const imageInfo = document.getElementById("imageInfo");
const imageMessage = document.getElementById("imageMessage");
const downloadImage = document.getElementById("downloadImage");

let selectedImage = null;
let originalImageURL = null;
let compressedURL = null;

function formatSize(bytes) {
  if (bytes < 1024) {
    return bytes + " Bytes";
  }

  if (bytes < 1024 * 1024) {
    return (bytes / 1024).toFixed(1) + " KB";
  }

  return (bytes / (1024 * 1024)).toFixed(2) + " MB";
}

function resetDownload() {
  downloadImage.hidden = true;
  downloadImage.removeAttribute("href");

  if (compressedURL) {
    URL.revokeObjectURL(compressedURL);
    compressedURL = null;
  }
}

imageInput.addEventListener("change", () => {
  const file = imageInput.files[0];

  selectedImage = null;
  previewArea.hidden = true;
  imageMessage.textContent = "";
  imageInfo.textContent = "";
  resetDownload();

  if (originalImageURL) {
    URL.revokeObjectURL(originalImageURL);
    originalImageURL = null;
  }

  if (!file) return;

  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
    imageMessage.textContent =
      "Please select a JPG, PNG or WebP image.";

    imageInput.value = "";
    return;
  }

  selectedImage = file;
  originalImageURL = URL.createObjectURL(file);

  imagePreview.src = originalImageURL;
  previewArea.hidden = false;

  imageInfo.textContent =
    "Original size: " + formatSize(file.size);
});

qualityInput.addEventListener("input", () => {
  qualityValue.textContent = qualityInput.value + "%";
});

compressBtn.addEventListener("click", () => {
  if (!selectedImage || !originalImageURL) {
    imageMessage.textContent = "Please choose an image first.";
    return;
  }

  compressBtn.disabled = true;
  compressBtn.textContent = "Compressing...";
  imageMessage.textContent = "";
  resetDownload();

  const img = new Image();

  img.onload = () => {
    try {
      const canvas = document.createElement("canvas");

      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;

      const context = canvas.getContext("2d");

      if (!context) {
        throw new Error("Canvas is not available.");
      }

      context.drawImage(img, 0, 0);

      const quality = Number(qualityInput.value) / 100;

      canvas.toBlob(blob => {
        compressBtn.disabled = false;
        compressBtn.textContent = "Compress Image";

        if (!blob) {
          imageMessage.textContent =
            "Compression failed. Please try another image.";
          return;
        }

        compressedURL = URL.createObjectURL(blob);

        downloadImage.href = compressedURL;
        downloadImage.hidden = false;

        const difference = selectedImage.size - blob.size;

        if (difference > 0) {
          const percent =
            (difference / selectedImage.size * 100).toFixed(1);

          imageInfo.textContent =
            "Original: " + formatSize(selectedImage.size) +
            " | Compressed: " + formatSize(blob.size) +
            " | Reduced by: " + percent + "%";
        } else {
          imageInfo.textContent =
            "Original: " + formatSize(selectedImage.size) +
            " | Compressed: " + formatSize(blob.size) +
            " | File size did not decrease.";
        }

        imageMessage.textContent =
          "Image compression completed!";

      }, "image/webp", quality);

    } catch (error) {
      compressBtn.disabled = false;
      compressBtn.textContent = "Compress Image";

      imageMessage.textContent =
        "Something went wrong. Please try another image.";
    }
  };

  img.onerror = () => {
    compressBtn.disabled = false;
    compressBtn.textContent = "Compress Image";

    imageMessage.textContent =
      "Could not open this image.";
  };

  img.src = originalImageURL;
});