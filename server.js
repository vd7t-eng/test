const express = require("express");
const fetch = require("node-fetch");

const app = express();
app.use(express.json());

const DISCORD_WEBHOOK = "https://discord.com/api/webhooks/1444620497399845015/RFaR9SV6d_snpULBFw76ddOjGB-zWT9EuoZ5fid7cgxfc2cVA0CpctTrKWf9rxvBd6x_";

app.post("/send-shirt", async (req, res) => {
  const { shirtId } = req.body;

  if (!shirtId) {
    return res.status(400).json({ error: "Missing shirtId" });
  }

  const imageUrl = `https://assetdelivery.roblox.com/v1/asset/?id=${shirtId}`;

  const payload = {
    content: ":thread: **Roblox Shirt Template**",
    embeds: [
      {
        title: `Shirt ID: ${shirtId}`,
        image: { url: imageUrl }
      }
    ]
  };

  try {
    await fetch(DISCORD_WEBHOOK, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Failed to send to Discord" });
  }
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});