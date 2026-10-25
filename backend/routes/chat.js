const express = require('express');
const Groq = require('groq-sdk');

const router = express.Router();

router.post('/', async (req, res) => {
  const { message, history } = req.body;

  if (!process.env.GROQ_API_KEY) {
    return res.status(500).json({ error: 'Groq API key is not configured in the backend .env file.' });
  }

  try {
    const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

    // Formatting previous messages for context
    let formattedHistory = [];
    formattedHistory.push({
      role: 'system',
      content: 'You are a helpful and polite customer support agent for AirBook, an airline flight booking service. Keep your answers relatively concise, friendly, and helpful.'
    });

    if (history && history.length > 0) {
      history.forEach(msg => {
        formattedHistory.push({
          role: msg.sender === 'AirBook Agent' || msg.sender === 'Bot' ? 'assistant' : 'user',
          content: msg.text
        });
      });
    }

    formattedHistory.push({
      role: 'user',
      content: message
    });

    const completion = await groq.chat.completions.create({
      messages: formattedHistory,
      model: 'qwen/qwen3.8-27b',
    });

    res.json({ reply: completion.choices[0]?.message?.content || 'Sorry, I could not process that request.' });
  } catch (error) {
    console.error('Groq API Error:', error);
    if (error.status === 503) {
      return res.json({ reply: 'Sorry, my AI brain is currently experiencing high demand. Please try asking again in a few moments!' });
    }
    res.status(500).json({ error: 'Failed to process chat request.' });
  }
});

module.exports = router;
