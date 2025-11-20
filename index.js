import express from "express";

const N8N_WALMART_WEBHOOK_URL = process.env.N8N_WALMART_WEBHOOK_URL;

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ status: "ok", service: "io-bridge", version: "0.1.0" });
});

app.post("/walmart", async (req, res) => {
  try {
    const resp = await fetch(N8N_WALMART_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body || {})
    });

    const text = await resp.text();

    if (!resp.ok) {
      return res.status(502).json({
        error: "Forward failed",
        status: resp.status,
        body: text
      });
    }

    return res.json({ status: "ok" });
  } catch (err) {
    return res.status(500).json({ error: "Internal error" });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`io-bridge on ${port}`));
