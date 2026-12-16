# StockTicker

A stock ticker learning project built with **Node.js**, **ES Modules**, **Dotenv**, and the **Google Gen AI SDK (`@google/genai`)**, paired with a frontend structure (`index.html`, CSS, and client-side JavaScript).

> **Status:** In active development. Core Node.js + Gemini integration and script testing are underway; full stock ticker data and UI features are still being built out.

---

## Tech Stack

- **Runtime:** Node.js (ES Modules via `"type": "module"` in `package.json`)
- **AI SDK:** `@google/genai`
- **Environment Management:** `dotenv`
- **Frontend:** `index.html`, CSS, and modular JavaScript (`js/`)

---

## Project Structure

```text
stockTicker/
├── js/
│   └── index.js          # Entry / test script for SDK & Gemini requests
├── .env                  # Local environment variables (git-ignored)
├── .gitignore
├── index.html            # Frontend entry page
└── package.json          # Project config, dependencies, and "type": "module"