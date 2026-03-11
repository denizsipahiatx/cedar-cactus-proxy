const express = require("express");
const cors = require("cors");
const fetch = require("node-fetch");

const app = express();
app.use(cors());
app.use(express.json());

const META_BASE = "https://graph.facebook.com/v19.0";
const TOKEN = process.env.META_TOKEN;

if (!TOKEN) console.warn("WARNING: META_TOKEN environment variable not set!");

app.get("/", (req, res) => res.json({ status: "Cedar & Cactus Proxy running 🌵", token_set: !!TOKEN }));

app.get("/accounts", async (req, res) => {
  try {
    const r = await fetch(`${META_BASE}/me/adaccounts?fields=name,account_id,account_status&limit=50&access_token=${TOKEN}`);
    res.json(await r.json());
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.get("/campaigns/:accountId", async (req, res) => {
  try {
    const r = await fetch(`${META_BASE}/${req.params.accountId}/campaigns?fields=name,status,objective,daily_budget,lifetime_budget&limit=50&access_token=${TOKEN}`);
    res.json(await r.json());
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.get("/insights/:accountId", async (req, res) => {
  try {
    const dp = req.query.date_preset || "last_30d";
    const r = await fetch(`${META_BASE}/${req.params.accountId}/insights?fields=spend,impressions,clicks,ctr,cpc,cpm,reach,purchase_roas,actions&date_preset=${dp}&access_token=${TOKEN}`);
    res.json(await r.json());
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.get("/campaign-insights/:accountId", async (req, res) => {
  try {
    const dp = req.query.date_preset || "last_30d";
    const r = await fetch(`${META_BASE}/${req.params.accountId}/insights?fields=campaign_name,spend,impressions,clicks,ctr,cpc,purchase_roas,actions&date_preset=${dp}&level=campaign&access_token=${TOKEN}`);
    res.json(await r.json());
  } catch (e) { res.status(500).json({ error: e.message }); }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Proxy running on port ${PORT}`));
