import 'dotenv/config.js';
import express from 'express';
import multer from 'multer';
import fs from 'fs';
import { GoogleGenAI } from '@google/genai';

const app = express();
const upload = multer();
const genAi = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const genModel = "gemini-2.5-flash";

app.use(express.json());

app.post('/generate-text', async (req, res) => {
  const { prompt } = req.body;
  const base64Image = req.file.buffer.toString("base64");

  try {
    const response = await genAi.models.generateContent({
      model: genModel,
      contents: prompt
    });

    res.status(200).json({ result: response.text })
  } catch (error) {
    res.status(500).json({ error: e.message })
  }
});

app.post('/generate-from-mage', upload.single("image"), async (req, res) => {
  const { prompt } = req.body;
  const base64Image = req.file.buffer.toString("base64");

  try {
    const response = await genAi.models.generateContent({
      model: genModel,
      contents: [
        {
          text: prompt, type: "text"
        },
        {
          inlineData: { data: base64Image, mimeType: req.file.mimetype }
        }
      ]
    });

    res.status(200).json({ result: response.text });
  } catch (error) {
    res.status(500).json({ error: e.message });
  }
});

app.post('/generate-from-document', upload.single("document"), async (req, res) => {
  const { prompt } = req.body;
  const base64Document = req.file.buffer.toString("base64");

  try {
    const response = await genAi.models.generateContent({
      model: genModel,
      contents: [
        {
          text: prompt ?? "tolong buat ringkasan dari dokumen yang terlampir", type: "text"
        },
        {
          inlineData: { data: base64Document, mimeType: req.file.mimetype }
        }
      ]
    });

    res.status(200).json({ result: response.text });
  } catch (error) {
    res.status(500).json({ error: e.message });
  }
});

app.post('/generate-from-audio', upload.single("audio"), async (req, res) => {
  const { prompt } = req.body;
  const base64Audio = req.file.buffer.toString("base64");

  try {
    const response = await genAi.models.generateContent({
      model: genModel,
      contents: [
        {
          text: prompt ?? "tolong buatkan transkrip dari audio berikut", type: "text"
        },
        {
          inlineData: { data: base64Audio, mimeType: req.file.mimetype }
        }
      ]
    });

    res.status(200).json({ result: response.text });
  } catch (error) {
    res.status(500).json({ error: e.message });
  }
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`server sedang berjalan http://localhost:${PORT}`);
})