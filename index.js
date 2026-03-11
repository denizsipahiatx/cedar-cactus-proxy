const express = require("express");
const cors = require("cors");
const fetch = require("node-fetch");

const app = express();
app.use(cors());
app.use(express.json());

const META_BASE = "https://graph.facebook.com/v19.0";

// Health check
app.get("/", (req, res) => res.json({ status: "Cedar & Cactus Proxy running 🌵" }));

// Generic Meta Graph API proxy
app.get("/meta/*", async (req, res) => {
  try {
    const path = req.params[0];
    const query = new URLSearchParams(req.query).toString();
    const url = `${META_BASE}/${path}${query ? "?" + query : ""}`;
    const response = await fetch(url);
    const data = await response.json();
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Proxy running on port ${PORT}`));
