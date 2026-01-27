import express from "express";
import dotenv from "dotenv";
import OpenAI from "openai";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const app = express();
app.use(express.json());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/* Serve frontend */
app.use(express.static(path.join(__dirname, "../public")));

/* OpenAI */
const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

/* AI Chat */
app.post("/chat", async (req, res) => {
    try {
        const completion = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [
                { role: "system", content: "You are a USB debugging assistant." },
                { role: "user", content: req.body.message }
            ]
        });

        res.json({ reply: completion.choices[0].message.content });
    } catch (err) {
        console.error(err);
        res.status(500).json({ reply: "AI error" });
    }
});

app.listen(3000, () => {
    console.log("✅ USB Debugger running at http://localhost:3000");
});
