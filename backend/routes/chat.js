const express = require('express');
const Groq = require('groq-sdk');
const { toFile } = Groq;

const router = express.Router();

const TEXT_CHAT_MODEL = 'qwen/qwen3.8-27b';
const VISION_CHAT_MODEL = 'meta-llama/llama-4-scout-17b-16e-instruct';
const TRANSCRIBE_MODEL = 'whisper-large-v3-turbo';

function buildSystemPrompt() {
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return `You are AirBook Agent, a friendly, concise flight-booking and customer-support assistant for AirBook.
Today's date is ${today}.

When a user wants to find or book a flight, collect the required search details:
1. Origin (city, airport name, or 3-letter code)
2. Destination (city, airport name, or 3-letter code)
3. Trip type (one-way or round trip)
4. Departure date (and return date ONLY if round trip; never ask for a return date on a one-way trip)
5. Number of travellers
6. Cabin class: Economy, Business, or First Class

Conversation rules:
- Ask ONLY for missing details. Never re-ask or repeat a long list of fields the user already gave. If some details are provided, briefly acknowledge them in one short line and ask only for the remaining ones.
- Accept natural-language dates (such as "tomorrow", "next Friday", or "15 December") relative to today's date. Confirm the exact interpreted calendar date if a date could be ambiguous or falls in the past.
- Validate inputs politely: if origin and destination are the same, or traveller count is 0 or negative, ask the user to clarify.
- If the user is unsure what to enter, give a short, helpful example.
- Keep replies warm, concise, and easy to scan (usually 2 to 6 short lines).
- STRICT PLAIN-TEXT OUTPUT: The chat bubble displays raw text, NOT Markdown. Never output **, __, #, backticks, or [label](url) syntax. Use plain numbered lists (1. ...), simple dashes (- ...), and line breaks.
- Once all required details are collected, summarize the trip details cleanly in one compact confirmation and let the user know they can enter those exact criteria in the AirBook Flight Search bar on the page to view live flights and book.
- Never invent or guess flight numbers, departure times, seat availability, prices, booking references (PNR), or payment confirmations.
- For existing bookings, cancellations, or support requests, guide the user to My Trips & Support in the navigation bar. If the user attaches a document or screenshot, assist using the provided details; if image contents are unavailable, politely ask for the text details (such as route, PNR, or error message).

Example first response when the user wants to book with no details given yet:
Sure—I can help you find a flight. Please share:

1. From (city or airport)
2. To (city or airport)
3. Trip type (one-way or round trip)
4. Departure date (and return date if round trip)
5. Number of travellers
6. Cabin class (Economy, Business, or First Class)

Example: "Delhi to Mumbai, one-way, 15 December, 2 travellers, Economy."`;
}

function cleanPlainTextReply(text) {
  if (!text || typeof text !== 'string') return '';
  return text
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/__(.*?)__/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/`([^`]+)`/g, '$1')
    .trim();
}

function formatFileSize(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function buildAttachmentNotes(attachments = []) {
  const textSections = [];
  const imageAttachments = [];

  for (const att of attachments) {
    if (!att || !att.name) continue;
    const isImage = typeof att.dataUrl === 'string' && att.dataUrl.startsWith('data:image/');

    if (isImage) {
      imageAttachments.push(att);
      continue;
    }

    if (typeof att.textContent === 'string' && att.textContent.trim()) {
      textSections.push(
        `[Attached file: ${att.name} (${formatFileSize(att.size)})]\n${att.textContent.slice(0, 12000)}`
      );
    } else {
      textSections.push(
        `[Attached file: ${att.name} (${att.type || 'document'}, ${formatFileSize(att.size)})]`
      );
    }
  }

  return { textSections, imageAttachments };
}

router.post('/', async (req, res) => {
  const { message = '', history = [], attachments = [] } = req.body || {};
  const trimmedMessage = typeof message === 'string' ? message.trim() : '';
  const safeAttachments = Array.isArray(attachments) ? attachments.slice(0, 5) : [];

  if (!trimmedMessage && safeAttachments.length === 0) {
    return res.status(400).json({ error: 'Please provide a message or attach at least one file.' });
  }

  if (!process.env.GROQ_API_KEY) {
    return res.status(500).json({ error: 'Groq API key is not configured in the backend .env file.' });
  }

  try {
    const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

    const formattedHistory = [
      {
        role: 'system',
        content: buildSystemPrompt()
      }
    ];

    if (Array.isArray(history) && history.length > 0) {
      history.forEach((msg) => {
        if (!msg) return;
        const attachmentSummary =
          Array.isArray(msg.attachments) && msg.attachments.length > 0
            ? `\n[Attachments: ${msg.attachments.map((a) => a.name).filter(Boolean).join(', ')}]`
            : '';
        const text = `${msg.text || ''}${attachmentSummary}`.trim();
        if (!text) return;

        formattedHistory.push({
          role: msg.sender === 'AirBook Agent' || msg.sender === 'Bot' ? 'assistant' : 'user',
          content: text
        });
      });
    }

    const { textSections, imageAttachments } = buildAttachmentNotes(safeAttachments);
    const combinedText = [trimmedMessage, ...textSections].filter(Boolean).join('\n\n');

    let reply;

    if (imageAttachments.length > 0) {
      const promptText =
        combinedText || 'Please review the attached image(s) and help me with my AirBook support query.';
      const multimodalMessages = [
        ...formattedHistory,
        {
          role: 'user',
          content: [
            { type: 'text', text: promptText },
            ...imageAttachments.map((img) => ({
              type: 'image_url',
              image_url: { url: img.dataUrl }
            }))
          ]
        }
      ];

      try {
        const visionCompletion = await groq.chat.completions.create({
          messages: multimodalMessages,
          model: VISION_CHAT_MODEL
        });
        reply = visionCompletion.choices[0]?.message?.content;
      } catch (visionErr) {
        console.warn('Vision model fallback to text model:', visionErr?.message || visionErr);
        const imageNames = imageAttachments.map((img) => `${img.name} (${formatFileSize(img.size)})`).join(', ');
        const fallbackText = `${promptText}\n\n[Attached image(s): ${imageNames}]`;
        const fallbackCompletion = await groq.chat.completions.create({
          messages: [...formattedHistory, { role: 'user', content: fallbackText }],
          model: TEXT_CHAT_MODEL
        });
        reply = fallbackCompletion.choices[0]?.message?.content;
      }
    } else {
      const completion = await groq.chat.completions.create({
        messages: [...formattedHistory, { role: 'user', content: combinedText }],
        model: TEXT_CHAT_MODEL
      });
      reply = completion.choices[0]?.message?.content;
    }

    const cleanedReply = cleanPlainTextReply(reply);
    res.json({ reply: cleanedReply || 'Sorry, I could not process that request.' });
  } catch (error) {
    console.error('Groq API Error:', error);
    if (error.status === 503) {
      return res.json({ reply: 'Sorry, my AI brain is currently experiencing high demand. Please try asking again in a few moments!' });
    }
    res.status(500).json({ error: 'Failed to process chat request.' });
  }
});

router.post('/transcribe', async (req, res) => {
  const { audioBase64, mimeType = 'audio/webm', filename = 'voice.webm' } = req.body || {};

  if (!audioBase64 || typeof audioBase64 !== 'string') {
    return res.status(400).json({ error: 'Audio data is required for transcription.' });
  }

  if (!process.env.GROQ_API_KEY) {
    return res.status(500).json({ error: 'Groq API key is not configured in the backend .env file.' });
  }

  try {
    const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
    const cleanBase64 = audioBase64.replace(/^data:[^;]+;base64,/, '');
    const audioBuffer = Buffer.from(cleanBase64, 'base64');

    if (!audioBuffer.length) {
      return res.status(400).json({ error: 'Recorded audio was empty.' });
    }

    const audioFile = await toFile(audioBuffer, filename, { type: mimeType });
    const transcription = await groq.audio.transcriptions.create({
      file: audioFile,
      model: TRANSCRIBE_MODEL,
      response_format: 'json'
    });

    res.json({ text: (transcription?.text || '').trim() });
  } catch (error) {
    console.error('Groq Transcription Error:', error);
    res.status(500).json({ error: 'Failed to transcribe audio.' });
  }
});

module.exports = router;
