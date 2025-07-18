
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { Configuration, OpenAIApi } = require("openai");

dotenv.config();

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

const configuration = new Configuration({
  apiKey: process.env.OPENAI_API_KEY,
});

const openai = new OpenAIApi(configuration);

app.post("/api/ai-quote", async (req, res) => {
  try {
    const prompt = "Give me an original inspirational quote with an author.";
    const completion = await openai.createChatCompletion({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 60,
    });

    const text = completion.data.choices[0].message.content.trim();
    const [quoteText, author] = text.includes("—")
      ? text.split("—").map((s) => s.trim())
      : [text, "AI Author"];

    res.json({ quote: { text: quoteText, author: author } });
  } catch (error) {
    console.error("Error generating quote:", error.response?.data || error.message);
    res.status(500).json({ error: "Failed to fetch AI quote." });
  }
});

app.listen(port, () => {
  console.log(`🚀 Server running at http://localhost:${port}`);
});
