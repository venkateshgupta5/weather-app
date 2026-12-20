// Vercel serverless proxy for WeatherAPI.com — keeps the API key off the client.
// GET /api/weather?q=<city>  ->  WeatherAPI current.json response (passed through)
export default async function handler(req, res) {
  const q = (req.query.q || "").toString().trim();
  if (!q) {
    res.status(400).json({ error: { message: "No matching location found." } });
    return;
  }

  const key = process.env.WEATHERAPI_KEY;
  if (!key) {
    res.status(500).json({ error: { message: "Weather service is not configured." } });
    return;
  }

  const url =
    "https://api.weatherapi.com/v1/current.json" +
    `?key=${key}&q=${encodeURIComponent(q)}&aqi=no`;

  try {
    const apiRes = await fetch(url);
    const data = await apiRes.json();
    // Pass WeatherAPI's own status code and body straight through so the
    // client can show the API's own error message (e.g. "No matching location found.").
    res.status(apiRes.status).json(data);
  } catch (e) {
    res.status(502).json({ error: { message: "Network error — could not reach the weather service." } });
  }
}
