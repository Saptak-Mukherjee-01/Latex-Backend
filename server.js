const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const fetch = require("node-fetch");

const app = express();
app.use(cors());
app.use(bodyParser.json());

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

app.post("/api/convert", async (req, res) => {
  try {
    const { shorthand } = req.body;

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: "You are a LaTeX shorthand converter. Convert shorthand into LaTeX code only." },
          { role: "user", content: shorthand }
        ]
      })
    });

    const data = await response.json();
    const latex = data.choices?.[0]?.message?.content || "Error: No output";

    res.json({ latex });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error connecting to OpenAI");
  }
});

app.listen(3000, () => console.log("✅ Backend running at http://localhost:3000/api/convert"));
