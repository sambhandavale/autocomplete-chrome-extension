const API_URL = "http://127.0.0.1:8000/api/predict";

console.log("✅ SmartMail Autocomplete content script loaded");

// --- Editor detection ---
const observer = new MutationObserver(() => {
  // Gmail and Outlook both use aria-label for message body
  const editors = document.querySelectorAll(
    'div[aria-label="Message Body"][contenteditable="true"], div[role="textbox"][aria-multiline="true"][contenteditable="true"]'
  );

  editors.forEach((editor) => {
    if (!editor.dataset.autocompleteAttached) {
      editor.dataset.autocompleteAttached = "true";
      console.log("✉️ Compose box detected");
      initAutocomplete(editor);
    }
  });
});

observer.observe(document.body, { childList: true, subtree: true });

// --- Main autocomplete logic ---
function initAutocomplete(editor) {
  const suggestionBox = document.createElement("div");
  Object.assign(suggestionBox.style, {
    position: "absolute",
    background: "#fff",
    border: "1px solid #ccc",
    borderRadius: "6px",
    padding: "6px 10px",
    fontSize: "14px",
    color: "#555",
    boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
    display: "none",
    zIndex: "99999",
  });
  document.body.appendChild(suggestionBox);

  let currentSuggestion = "";
  let lastText = "";

  editor.addEventListener("input", async (e) => {
    const text = e.target.innerText.trim();
    if (!text || text === lastText) return;
    lastText = text;

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prefix: text, top_k: 5 }),
      });

      if (!res.ok) return;
      const data = await res.json();
      const predictions = data?.predictions || [];
      const topWord = predictions.length > 0 ? predictions[0][0] : "";

      if (topWord) {
        currentSuggestion = topWord;
        showSuggestion(editor, suggestionBox, topWord);
      } else {
        suggestionBox.style.display = "none";
      }
    } catch (err) {
      console.error("❌ API error:", err);
    }
  });

  // Press 'C' to accept suggestion
  editor.addEventListener("keydown", (e) => {
    if ((e.key === "c" || e.key === "C") && suggestionBox.style.display === "block") {
      e.preventDefault();
      insertTextAtCursor(editor, " " + currentSuggestion);
      suggestionBox.style.display = "none";
    }
  });

  function showSuggestion(editor, box, text) {
    const selection = window.getSelection();
    let rect = null;

    try {
      if (selection.rangeCount > 0) {
        const range = selection.getRangeAt(0).cloneRange();
        const tempSpan = document.createElement("span");
        tempSpan.textContent = "\u200b"; // zero-width space
        range.insertNode(tempSpan);
        rect = tempSpan.getBoundingClientRect();
        tempSpan.remove();
      }
    } catch (e) {
      rect = editor.getBoundingClientRect();
    }

    if (!rect) {
      rect = editor.getBoundingClientRect();
    }

    box.textContent = text;
    box.style.top = rect.top + 25 + window.scrollY + "px";
    box.style.left = rect.left + window.scrollX + "px";
    box.style.display = "block";
  }

  function insertTextAtCursor(el, text) {
    const sel = window.getSelection();
    if (!sel.rangeCount) return;
    const range = sel.getRangeAt(0);
    range.deleteContents();
    range.insertNode(document.createTextNode(text));
    range.collapse(false);
    sel.removeAllRanges();
    sel.addRange(range);
  }
}
