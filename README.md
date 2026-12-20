# SKYCRED · Weather

> Check the sky's credit score before you step out.

A single-page, CRED-styled weather lookup. Type a city (or tap one of 10 popular cities) and get current conditions on a dark "credit card" with a one-line weather mood. No framework, no build step, no storage.

## How it works

- `index.html` — the whole UI (inline CSS + JS, CRED dark/gold/purple card aesthetic).
- `api/weather.js` — a Vercel serverless function that proxies [WeatherAPI.com](https://www.weatherapi.com/)'s `current.json` endpoint. The API key lives in `WEATHERAPI_KEY` (env var), **not** in page source.
- The browser calls `/api/weather?q=<city>`; the function adds the key and passes the response (and the API's own error messages) straight back.

## The mood pill

A client-side `getMood(tempC, humidity, windKph)` checks eight rules top-to-bottom and returns the first match — the product's one original feature. It uses the unrounded `temp_c`, so a card reading "36°C" (from 35.6°C) can still show "Warm & Sunny".

## Local development

```bash
cp .env.example .env    # add your WeatherAPI key
npx vercel dev          # serves index.html + /api/weather
```

## Deploy

Set `WEATHERAPI_KEY` in the Vercel project's Environment Variables, then deploy. The page is static; only `/api/weather` runs server-side.

---
Powered by WeatherAPI.com · Not a real credit score, just vibes.
