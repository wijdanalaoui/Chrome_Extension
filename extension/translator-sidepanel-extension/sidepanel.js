const API_URL = "http://localhost:8080/DFINAL/restapi/translate";

const sourceTextEl = document.getElementById("sourceText");
const translateBtn = document.getElementById("translateBtn");
const translationBox = document.getElementById("translationBox");
const statusEl = document.getElementById("status");

function setStatus(message, type = "") {
  statusEl.textContent = message;
  statusEl.className = `status ${type}`.trim();
}

async function loadSelectedText() {
  const data = await chrome.storage.local.get(["selectedText"]);
  const selectedText = data.selectedText || "";

  sourceTextEl.value = selectedText;

  if (selectedText.trim()) {
    await translateText(selectedText);
  } else {
    translationBox.textContent = "";
    setStatus("No selected text found. Highlight text on a page, then right-click.", "");
  }
}

async function translateText(text) {
  const trimmed = text.trim();

  if (!trimmed) {
    translationBox.textContent = "";
    setStatus("Please provide some text to translate.", "error");
    return;
  }

  setStatus("Translating...", "");

  try {
    const body = new URLSearchParams();
    body.append("text", trimmed);

    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded"
      },
      body: body.toString()
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Request failed.");
    }

    translationBox.textContent = data.translation || "";
    setStatus("Translation completed.", "success");
  } catch (error) {
    translationBox.textContent = "";
    setStatus(`Error: ${error.message}`, "error");
  }
}

translateBtn.addEventListener("click", async () => {
  await chrome.storage.local.set({ selectedText: sourceTextEl.value });
  await translateText(sourceTextEl.value);
});

// Reload text when the side panel is opened
document.addEventListener("DOMContentLoaded", loadSelectedText);

// Update panel automatically if service worker stores a new selection
chrome.storage.onChanged.addListener((changes, areaName) => {
  if (areaName !== "local" || !changes.selectedText) return;

  const newText = changes.selectedText.newValue || "";
  sourceTextEl.value = newText;

  if (newText.trim()) {
    translateText(newText);
  }
});