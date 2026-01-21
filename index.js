const express = require("express");
const fetch = require("node-fetch");

const app = express();
app.use(express.json());

const DISCORD_WEBHOOK = process.env.WEBHOOK;

app.post("/send-shirt", async (req, res) => {
  const { shirtId } = req.body;
  if (!shirtId) return res.status(400).send("Missing ID");

  const img = `https://assetdelivery.roblox.com/v1/asset/?id=${shirtId}`;

  const payload = {
    content: ":thread: Roblox Shirt Template",
    embeds: [
      {
        title: `Shirt ID: ${shirtId}`,
        image: { url: img }
      }
    ]
  };

  try {
    await fetch(DISCORD_WEBHOOK, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    res.send("ok");
  } catch {
    res.status(500).send("error");
  }
});

app.listen(process.env.PORT || 3000);