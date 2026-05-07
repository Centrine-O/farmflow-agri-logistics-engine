# 🌾 FarmFlow — Agri-Logistics Engine

> An AI-powered agricultural logistics platform that streamlines farm supply chain operations using Gemini AI.

---

## ✨ Features

- 🤖 **AI-Powered Insights** — Real-time logistics recommendations powered by Google Gemini
- 📦 **Supply Chain Tracking** — End-to-end visibility from farm to market
- 📊 **Analytics Dashboard** — Interactive charts and KPIs for agri-operations
- 🚚 **Route Optimization** — Smart delivery scheduling and route planning
- 🌱 **Crop & Inventory Management** — Track produce, stock levels, and seasonal cycles

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19 + TypeScript |
| Build Tool | Vite 6 |
| Styling | Tailwind CSS v4 |
| AI | Google Gemini API (`@google/genai`) |
| Charts | Recharts |
| Animations | Motion |

---

## 🚀 Run Locally

**Prerequisites:** Node.js 18+

```bash
# 1. Clone the repo
git clone https://github.com/Centrine-O/farmflow-agri-logistics-engine.git
cd farmflow-agri-logistics-engine

# 2. Install dependencies
npm install

# 3. Set your Gemini API key
cp .env.example .env.local
# Edit .env.local and add your GEMINI_API_KEY

# 4. Start the dev server
npm run dev
```

App will be running at `http://localhost:3000`

---

## 🔑 Environment Variables

| Variable | Description |
|----------|-------------|
| `GEMINI_API_KEY` | Your Google Gemini API key — get one at [aistudio.google.com](https://aistudio.google.com) |

---

## 📄 License

MIT — feel free to use and build on this project.
