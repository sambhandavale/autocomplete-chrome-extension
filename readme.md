# ✉️ AI-Powered Email Autocomplete Chrome Extension

![Python](https://img.shields.io/badge/Python-3.10+-blue.svg)
![FastAPI](https://img.shields.io/badge/Backend-FastAPI-green.svg)
![Chrome Extension](https://img.shields.io/badge/Frontend-Chrome_Extension-orange.svg)
![License](https://img.shields.io/badge/License-MIT-lightgrey.svg)

> 🚀 Boost your email writing flow — get smart AI-powered autocomplete suggestions as you type!

---

## 🌟 Overview

The **AI-Powered Email Autocomplete Chrome Extension** helps users compose emails faster and more efficiently.  
Powered by an **N-Gram Language Model**, it predicts the next word or phrase in real-time — similar to Gmail’s Smart Compose — but completely local and customizable.

This project includes both the **FastAPI backend** for processing predictions and the **Chrome Extension frontend** for seamless integration with email platforms.

---

## 🧠 Features

✅ **Real-Time Autocomplete** – Get intelligent predictions as you type  
✅ **Works on Gmail & Outlook Web** – Smooth integration across major platforms  
✅ **Local AI Server** – Your data stays private, no third-party API calls  
✅ **FastAPI Backend** – Lightweight, fast, and easy to run  
✅ **Keyboard Support** – Press `C` to accept predictions instantly  
✅ **Testing UI** – Try the autocomplete model right from the popup  
✅ **Open Source & Customizable** – Extend the model or frontend easily  

---

## 🧩 Tech Stack

### 🖥️ Backend
- **Python 3.10+**
- **FastAPI** – For serving prediction endpoints  
- **Uvicorn** – ASGI server for FastAPI  
- **Pickle** – Model storage format for trained N-Gram models  

### 🌐 Frontend (Chrome Extension)
- **Manifest v3**
- **HTML, CSS, JavaScript**
- **Dynamic Content Scripts** for Gmail and Outlook  
- **Popup UI** for testing predictions manually  

---

## 📁 Project Structure

```

.
├── app/
│   ├── models/
│   │   └── finepersonas_email_model(n3).pkl   # (ignored in .gitignore)
│   ├── routes/
│   │   ├── main.py        # FastAPI main entry point
│   │   ├── model.py       # Prediction logic and model loading
│   │   ├── utils.py       # Helper utilities
│   │   └── **init**.py
│   └── **pycache**/       # Ignored
│
├── email-autocomplete-extension/
│   ├── manifest.json      # Chrome extension manifest
│   ├── background.js      # Handles API messaging
│   ├── content.js         # Injects autocomplete in Gmail/Outlook
│   ├── popup.html         # Extension popup interface
│   ├── popup.js           # Fetch predictions from backend
│   └── popup.css          # Styles for popup
│
├── requirements.txt
├── .gitignore
└── README.md

````

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/email-autocomplete-extension.git
cd email-autocomplete-extension
````

### 2️⃣ Create a Virtual Environment

```bash
python -m venv venv
```

Activate it:

**Windows**

```bash
venv\Scripts\activate
```

**Mac/Linux**

```bash
source venv/bin/activate
```

### 3️⃣ Install Dependencies

```bash
pip install -r requirements.txt
```

### 4️⃣ Run the Backend Server

```bash
uvicorn app.routes.main:app --reload
```

Your API will now run on **[http://127.0.0.1:8000](http://127.0.0.1:8000)**

---

## 🌍 Load the Chrome Extension

1. Open Chrome and go to **chrome://extensions/**
2. Enable **Developer Mode** (top-right corner)
3. Click **“Load unpacked”**
4. Select the `email-autocomplete-extension/` folder
5. Open Gmail or Outlook and start typing — AI suggestions will appear 💡

---

## 🧠 Example API Request

**Endpoint:** `POST /api/predict`

```json
{
  "prefix": "thank you for ",
  "top_k": 5
}
```

**Response:**

```json
{
  "prefix": "thank you for ",
  "predictions": [
    ["your", 0.045],
    ["the", 0.021],
    ["taking", 0.011],
    ["reaching", 0.008],
    ["considering", 0.006]
  ]
}
```

---

## 🛠️ Roadmap

* 💬 Floating suggestion box with inline highlighting
* 🧩 Add 4-gram / 5-gram model support
* 🧠 Context-aware predictions using BERT-lite model
* 🌐 Cross-browser support (Edge, Firefox)
* ☁️ Deploy FastAPI backend to Render / Railway / Vercel

---

## 🧰 .gitignore Example

```
venv/
__pycache__/
*.pyc
*.pkl
.DS_Store
```

---

## 💡 Credits

Developed with ❤️ by **Samarth Bhandavale**
AI model trained using **FinePersonas Email Dataset** for natural predictive text behavior.
Built for productivity. Powered by open-source AI ⚙️

---

## 🪄 License

This project is licensed under the **MIT License**.
You’re free to use, modify, and distribute it with attribution.

---

## ⭐ Contributing

Contributions are welcome!
If you’d like to improve the model or the UI:

1. Fork this repo
2. Create your feature branch

   ```bash
   git checkout -b feature-name
   ```
3. Commit your changes

   ```bash
   git commit -m "Added new feature"
   ```
4. Push to your branch and open a **Pull Request** 🚀

---

## 📫 Contact

For queries or collaborations:
📧 **[samarth.bhandavale@gmail.com](mailto:samarth.bhandavale@gmail.com)**
🌐 [GitHub Profile](https://github.com/YOUR_USERNAME)

---

```
