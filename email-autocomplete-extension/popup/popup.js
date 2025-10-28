document.getElementById("testBtn").addEventListener("click", async () => {
  const input = document.getElementById("inputText").value.trim();
  const resultsBox = document.getElementById("results");
  resultsBox.textContent = "⏳ Fetching suggestions...";

  try {
    const response = await fetch("http://127.0.0.1:8000/api/predict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prefix: input, top_k: 5 }),
    });

    if (!response.ok) throw new Error("API Error: " + response.status);
    const data = await response.json();

    if (data.predictions && data.predictions.length > 0) {
      // Each prediction is [word, prob]
      const formatted = data.predictions
        .map(
          ([word, prob], i) =>
            `${i + 1}. ${word}  (${(prob * 100).toFixed(2)}%)`
        )
        .join("\n");

      resultsBox.textContent = formatted;
    } else {
      resultsBox.textContent = "No suggestions found.";
    }
  } catch (err) {
    resultsBox.textContent = "❌ Error: " + err.message;
  }
});
