
document.addEventListener("DOMContentLoaded", () => {

  // LANGUAGE BUTTON
  let sinhala = false;

  document.getElementById("languageBtn").addEventListener("click", () => {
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

    document.getElementById("search").placeholder =
      sinhala ? "Tools සොයන්න..." : "Search tools...";

    document.getElementById("wordText").placeholder =
      sinhala ? "මෙතැන ඔබගේ Text එක ලියන්න..." :
      "Type or paste your text here...";

    document.getElementById("clearText").textContent =
      sinhala ? "මකන්න" : "Clear Text";

    document.getElementById("languageBtn").textContent =
      sinhala ? "English" : "සිංහල";
  });

  // SEARCH
  document.getElementById("search").addEventListener("input", function () {
    const query = this.value.toLowerCase();

    document.querySelectorAll(".tool-card").forEach(card => {
      card.style.display =
        card.textContent.toLowerCase().includes(query)
        ? "block" : "none";
    });
  });

  // WORD COUNTER
  const wordText = document.getElementById("wordText");

  function updateCounter() {
    const text = wordText.value;

    const words = text.trim()
      ? text.trim().split(/\s+/u).length
      : 0;

    document.getElementById("wordCount").textContent = words;
    document.getElementById("charCount").textContent = text.length;
    document.getElementById("noSpaceCount").textContent =
      text.replace(/\s/g, "").length;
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
            ? display.value.slice(0, -1) : "0";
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

});

// IMAGE COMPRESSOR

const imageInput = document.getElementById("imageInput");
const imagePreviewArea = document.getElementById("imagePreviewArea");
const imagePreview = document.getElementById("imagePreview");
const qualityInput = document.getElementById("quality");
const qualityValue = document.getElementById("qualityValue");
const compressBtn = document.getElementById("compressBtn");
const imageInfo = document.getElementById("imageInfo");
const imageMessage = document.getElementById("imageMessage");
const downloadImage = document.getElementById("downloadImage");

let selectedImage = null;
let compressedURL = null;

function formatSize(bytes) {
  if (bytes < 1024) return bytes + " Bytes";
  if (bytes < 1024 * 1024) {
    return (bytes / 1024).toFixed(1) + " KB";
  }
  return (bytes / (1024 * 1024)).toFixed(2) + " MB";
}

// Select image
imageInput.addEventListener("change", () => {
  const file = imageInput.files[0];

  selectedImage = null;
  imagePreviewArea.hidden = true;
  imageMessage.textContent = "";
  imageInfo.textContent = "";
  downloadImage.hidden = true;

  if (compressedURL) {
    URL.revokeObjectURL(compressedURL);
    compressedURL = null;
  }

  if (!file) return;

  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
    imageMessage.textContent = "Please select a JPG, PNG or WebP image.";
    imageInput.value = "";
    return;
  }

  selectedImage = file;
  imagePreview.src = URL.createObjectURL(file);
  imagePreviewArea.hidden = false;

  imageInfo.textContent = "Original size: " + formatSize(file.size);
});

// Quality slider
qualityInput.addEventListener("input", () => {
  qualityValue.textContent = qualityInput.value + "%";
});

// Compress image
compressBtn.addEventListener("click", () => {
  if (!selectedImage) {
    imageMessage.textContent = "Please choose an image first.";
    return;
  }

  compressBtn.disabled = true;
  compressBtn.textContent = "Compressing...";
  imageMessage.textContent = "";

  const img = new Image();

  img.onload = () => {
    try {
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;

      const context = canvas.getContext("2d");
      context.drawImage(img, 0, 0);

      const quality = Number(qualityInput.value) / 100;

      canvas.toBlob(blob => {
        compressBtn.disabled = false;
        compressBtn.textContent = "Compress Image";

        if (!blob) {
          imageMessage.textContent = "Compression failed. Try another image.";
          return;
        }

        if (compressedURL) {
          URL.revokeObjectURL(compressedURL);
        }

        compressedURL = URL.createObjectURL(blob);
        downloadImage.href = compressedURL;
        downloadImage.hidden = false;

        const difference = selectedImage.size - blob.size;

        if (difference > 0) {
          const percent = (difference / selectedImage.size * 100).toFixed(1);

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

        imageMessage.textContent = "Image compression completed!";
      }, "image/webp", quality);

    } catch (error) {
      compressBtn.disabled = false;
      compressBtn.textContent = "Compress Image";
      imageMessage.textContent = "Something went wrong. Try another image.";
    }
  };

  img.onerror = () => {
    compressBtn.disabled = false;
    compressBtn.textContent = "Compress Image";
    imageMessage.textContent = "Could not open this image.";
  };

  img.src = imagePreview.src;
});
