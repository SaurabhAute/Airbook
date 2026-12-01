const express = require('express');
const Groq = require('groq-sdk');
const { toFile } = Groq;

const router = express.Router();

const TEXT_CHAT_MODEL = 'qwen/qwen3.8-27b';
const VISION_CHAT_MODEL = 'meta-llama/llama-4-scout-17b-16e-instruct';
const TRANSCRIBE_MODEL = 'whisper-large-v3-turbo';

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
        content:
          'You are a helpful and polite customer support agent for AirBook, an airline flight booking service. Keep your answers relatively concise, friendly, and helpful. Users may attach images or documents (such as boarding passes, itineraries, or screenshots); review any provided details and assist accordingly.'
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

    res.json({ reply: reply || 'Sorry, I could not process that request.' });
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
