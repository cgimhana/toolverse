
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
