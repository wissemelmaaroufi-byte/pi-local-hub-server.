import express from "express";

const app = express();
app.use(express.json());

app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "https://wissemelmaaroufi-byte.github.io");
  res.header("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.sendStatus(200);
  next();
});

const PI_API_KEY = process.env.PI_API_KEY;
const PI_API = "https://api.minepi.com/v2";

app.get("/", (req, res) => {
  res.status(200).send("Servidor Pi listo");
});

app.post("/api/payments/approve", async (req, res) => {
  const { paymentId } = req.body;
  try {
    const r = await fetch(`${PI_API}/payments/${paymentId}/approve`, {
      method: "POST",
      headers: {
        Authorization: `Key ${PI_API_KEY}`,
        "Content-Type": "application/json",
      },
    });
    const data = await r.json();
    res.status(r.status).json(data);
  } catch (err) {
    res.status(500).json({ error: String(err) });
  }
});

app.post("/api/payments/complete", async (req, res) => {
  const { paymentId, txid } = req.body;
  try {
    const r = await fetch(`${PI_API}/payments/${paymentId}/complete`, {
      method: "POST",
      headers: {
        Authorization: `Key ${PI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ txid }),
    });
    const data = await r.json();
    res.status(r.status).json(data);
  } catch (err) {
    res.status(500).json({ error: String(err) });
  }
});

app.listen(process.env.PORT || 3000, () => console.log("Servidor Pi listo"));
