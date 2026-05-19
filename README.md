# /*/ RegexDecoded

> **"What's this pattern even doing?"** — Stop guessing. Start decoding.

RegexDecoded is a high-octane developer tool designed to demystify regular expressions. Whether you're debugging a legacy pattern or crafting a complex new one, RegexDecoded provides a visual token map, live testing environment, and AI-powered explanations (or roasts) to keep your regex game sharp.

---

## ⚡ Key Features

| Feature | Description |
| :--- | :--- |
| **⬡ Token Map** | Instant visual breakdown of every character class, group, and quantifier. |
| **◫ Live Tester** | Real-time highlighting and match details as you type sample text. |
| **✦ AI Explainer** | Natural language breakdown of complex logic via OpenRouter (BYOK). |
| **🔥 The Roast** | Get your regex brutally critiqued by an AI that knows better (with optimizations). |
| **◫ Quick Library** | One-click templates for common patterns like Email, URL, and Phone. |

---

## 🛠️ Tech Stack

- **Frontend:** Pure HTML5, CSS3 (Modern Dark Theme), Vanilla JavaScript.
- **Backend:** Node.js, Express (API Proxy).
- **AI Integration:** OpenRouter API (supports Gemini, Llama, DeepSeek, etc.).
- **Icons/Fonts:** Google Fonts (JetBrains Mono, Syne).

---

## 🚀 Getting Started

### 1. Clone & Install
```bash
git clone https://github.com/your-username/regex-decode.git
cd regex-decode
npm install
```

### 2. Configure Environment
Create a `.env` file in the root directory:
```env
API_KEY=your_openrouter_api_key_here
PORT=3000
```
*Note: You can also use the application in "BYOK Mode" by entering your key directly in the UI settings.*

### 3. Launch
```bash
npm start
```
Open `http://localhost:3000` in your browser.

---

## 🌐 Deployment (How to go Live for Free)

To share this tool with the world without spending a dime, I recommend these platforms:

### 1. **Vercel (Recommended)**
Perfect for Node.js apps.
- Connect your GitHub repo.
- Vercel will automatically detect the Node.js environment.
- Add your `API_KEY` as an Environment Variable in the Vercel dashboard.

### 2. **Render**
- Create a new "Web Service".
- Select your repo.
- Use `npm start` as the start command.
- Free tier includes a `*.onrender.com` subdomain.

### 3. **Railway**
- Great for quick Node.js deployments.
- Provides a generous free trial credit.


---

## 🛡️ Security & Fault Fixes
During development, the following improvements were made:
- **Static File Protection:** Server no longer exposes the entire root directory (prevents `.env` leaks).
- **Entry Point Correction:** Updated `package.json` to properly point to `server.js`.
- **BYOK Safety:** API keys entered in the UI are never stored on the server; they remain in the user's browser `localStorage`.

---

## 🎨 Future 3D Roadmap
*Want to make it even more "3D"?* 
I recommend integrating **Three.js** to create a "Regex Nebula" — a 3D sphere where each node represents a token in your pattern. Drag and rotate the regex to see the structure from different angles!

---

Built with ❤️ for the Developer Community.
