# NYARIKI FX AI — Starter v1

A mobile-friendly web app / installable PWA starter for Forex, XAUUSD and Deriv Synthetic Indices. The current version analyses chart screenshots and trader notes through an AI API. It does **not** fetch live quotes, generate verified live signals, or place trades.

## Requirements
- Node.js 18 or newer
- An OpenAI API key with API access (API billing is separate from ChatGPT)
- Internet connection for AI analysis

## Run on your computer
1. Extract this ZIP.
2. Open the project folder in a terminal.
3. Run `npm install`.
4. Copy `.env.example` to `.env`.
5. Put your API key after `OPENAI_API_KEY=` in `.env`. Keep this file private; never share it or upload it publicly.
6. Run `npm start`.
7. Open `http://localhost:3000`.

## Use on Android
For Android installation, deploy this app over HTTPS to a hosting provider, open its URL in Chrome, then use Chrome menu → **Install app** or **Add to Home screen**. This PWA approach gives an app-like Android experience. A Play Store APK/AAB is not included in this starter.

## Current features
- Market selection: Forex, Gold and Deriv Synthetic Indices
- M5, M15, H1 and H4 timeframe selection
- Upload a chart screenshot (PNG/JPG/WebP, up to 7 MB)
- Add trader notes and request a structured AI review
- Risk-first instructions: WAIT if evidence is unclear; no guaranteed outcomes
- Responsive mobile and desktop layout

## Important limitations / next development phase
- No live price feed or broker/Deriv connection yet.
- AI output is not a confirmed trade signal. Verify levels, spread, contract specifications and risk yourself.
- No automated execution or account access.
- For production, add authentication, rate limiting, secure hosting, logging, image limits, and a licensed/reliable market-data provider. Deriv Synthetic data should come from an approved Deriv API/WebSocket integration; Forex/Gold data requires a suitable provider.
- Do not expose API keys in browser JavaScript or commit `.env` to source control.

## Project structure
- `server.js` — secure server-side AI request proxy
- `public/index.html` — dashboard
- `public/styles.css` — responsive dark/gold design
- `public/app.js` — chart upload, timeframe selection and analysis request
- `public/manifest.webmanifest`, `public/sw.js` — PWA install/offline shell
