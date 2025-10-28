const API_URL = "http://127.0.0.1:8000/api/predict"; // change to deployed URL later

chrome.runtime.onMessage.addListener(async (msg, sender, sendResponse) => {
  if (msg.action === "predict") {
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prefix: msg.text, top_k: 3 })
      });
      const data = await response.json();
      sendResponse({ predictions: data.predictions });
    } catch (err) {
      console.error("Prediction error:", err);
      sendResponse({ error: "Failed to fetch predictions" });
    }
  }
  return true; // Keep channel open for async response
});
