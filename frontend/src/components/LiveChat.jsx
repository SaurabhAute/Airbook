import { useState, useRef, useEffect, useContext, useCallback } from 'react';
import axios from 'axios';
const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000').replace(/\/+$/, '');
import { AuthContext } from '../context/AuthContext';
import './LiveChat.css';

const MAX_FILES = 5;
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024;
const TEXT_FILE_EXTENSIONS = ['.txt', '.csv', '.json', '.md', '.log', '.xml', '.html', '.yml', '.yaml'];

const formatFileSize = (bytes) => {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

const isTextLikeFile = (file) => {
  if (file.type && file.type.startsWith('text/')) return true;
  if (file.type === 'application/json' || file.type === 'application/xml') return true;
  const lowerName = (file.name || '').toLowerCase();
  return TEXT_FILE_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
};

const readAsDataURL = (blob) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(blob);
  });

const readAsText = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Failed to read text file'));
    reader.readAsText(file);
  });

const buildAttachmentFromFile = async (file) => {
  const id = `${file.name}-${file.size}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  const isImage = Boolean(file.type && file.type.startsWith('image/'));

  if (isImage) {
    const dataUrl = await readAsDataURL(file);
    return {
      id,
      name: file.name || 'image.png',
      type: file.type,
      size: file.size,
      isImage: true,
      dataUrl
    };
  }

  const previewUrl = URL.createObjectURL(file);
  if (isTextLikeFile(file)) {
    const rawText = await readAsText(file);
    return {
      id,
      name: file.name,
      type: file.type || 'text/plain',
      size: file.size,
      isImage: false,
      previewUrl,
      textContent: typeof rawText === 'string' ? rawText.slice(0, 12000) : ''
    };
  }

  return {
    id,
    name: file.name,
    type: file.type || 'application/octet-stream',
    size: file.size,
    isImage: false,
    previewUrl
  };
};

const LiveChat = () => {
  const { user } = useContext(AuthContext);
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'Bot', text: 'Hi there! Welcome to AirBook. How can I help you today?' }
  ]);
  const [input, setInput] = useState('');
  const [attachments, setAttachments] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [statusError, setStatusError] = useState('');
  const [position, setPosition] = useState({ right: 25, bottom: 25 });
  const [isDragging, setIsDragging] = useState(false);

  const containerRef = useRef(null);
  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);
  const inputRef = useRef(null);
  const recognitionRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const mediaStreamRef = useRef(null);
  const audioChunksRef = useRef([]);
  const speechBaseTextRef = useRef('');
  const usedSpeechResultRef = useRef(false);
  const switchingToRecorderRef = useRef(false);
  const cancelRecordingRef = useRef(false);
  const suppressClickRef = useRef(false);
  const dragCleanupRef = useRef(null);

  const releaseMediaStream = useCallback(() => {
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
  }, []);

  const cleanupVoiceResources = useCallback((cancel = false) => {
    cancelRecordingRef.current = cancel;

    if (recognitionRef.current) {
      try {
        if (cancel) {
          recognitionRef.current.abort();
        } else {
          recognitionRef.current.stop();
        }
      } catch {
        // Ignore stop errors if recognition already ended
      }
      recognitionRef.current = null;
    }

    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      try {
        mediaRecorderRef.current.stop();
      } catch {
        releaseMediaStream();
      }
    } else if (cancel) {
      releaseMediaStream();
    }
  }, [releaseMediaStream]);

  const stopVoiceInput = (cancel = false) => {
    cleanupVoiceResources(cancel);
    setIsRecording(false);
  };

  const toggleChat = () => {
    if (isOpen) {
      stopVoiceInput(true);
    }
    setIsOpen((prev) => !prev);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isOpen, attachments.length]);

  const clampPosition = useCallback((right, bottom, width, height) => {
    const margin = 8;
    const maxRight = Math.max(margin, window.innerWidth - width - margin);
    const maxBottom = Math.max(margin, window.innerHeight - height - margin);
    return {
      right: Math.min(Math.max(right, margin), maxRight),
      bottom: Math.min(Math.max(bottom, margin), maxBottom)
    };
  }, []);

  const keepInsideViewport = useCallback(() => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPosition((prev) => {
      const clamped = clampPosition(prev.right, prev.bottom, rect.width, rect.height);
      if (clamped.right === prev.right && clamped.bottom === prev.bottom) return prev;
      return clamped;
    });
  }, [clampPosition]);

  useEffect(() => {
    const rafId = requestAnimationFrame(keepInsideViewport);
    return () => cancelAnimationFrame(rafId);
  }, [isOpen, keepInsideViewport]);

  useEffect(() => {
    window.addEventListener('resize', keepInsideViewport);
    return () => window.removeEventListener('resize', keepInsideViewport);
  }, [keepInsideViewport]);

  useEffect(() => {
    return () => {
      cleanupVoiceResources(true);
      dragCleanupRef.current?.();
    };
  }, [cleanupVoiceResources]);

  const handleDragStart = (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (e.target.closest('button:not(.chat-fab-btn)')) return;

    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;

    dragCleanupRef.current?.();

    const drag = {
      startX: e.clientX,
      startY: e.clientY,
      startRight: position.right,
      startBottom: position.bottom,
      width: rect.width,
      height: rect.height,
      moved: false
    };

    const handlePointerMove = (moveEvent) => {
      const dx = moveEvent.clientX - drag.startX;
      const dy = moveEvent.clientY - drag.startY;

      if (!drag.moved && Math.hypot(dx, dy) < 5) return;

      if (!drag.moved) {
        drag.moved = true;
        setIsDragging(true);
      }

      setPosition(clampPosition(drag.startRight - dx, drag.startBottom - dy, drag.width, drag.height));
    };

    const stopDragging = () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', stopDragging);
      window.removeEventListener('pointercancel', stopDragging);
      dragCleanupRef.current = null;

      if (drag.moved) {
        suppressClickRef.current = true;
        setIsDragging(false);
        setTimeout(() => {
          suppressClickRef.current = false;
        }, 0);
      }
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', stopDragging);
    window.addEventListener('pointercancel', stopDragging);
    dragCleanupRef.current = () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', stopDragging);
      window.removeEventListener('pointercancel', stopDragging);
    };
  };

  const handleFabClick = () => {
    if (suppressClickRef.current) {
      suppressClickRef.current = false;
      return;
    }
    toggleChat();
  };

  const addFiles = async (fileList) => {
    const incoming = Array.from(fileList || []);
    if (incoming.length === 0) return;

    setStatusError('');
    const remainingSlots = MAX_FILES - attachments.length;
    if (remainingSlots <= 0) {
      setStatusError(`You can attach up to ${MAX_FILES} files per message.`);
      return;
    }

    const accepted = [];
    for (const file of incoming.slice(0, remainingSlots)) {
      if (file.size > MAX_FILE_SIZE_BYTES) {
        setStatusError(`"${file.name}" exceeds the 5 MB file size limit.`);
        continue;
      }
      try {
        const processed = await buildAttachmentFromFile(file);
        accepted.push(processed);
      } catch {
        setStatusError(`Could not read "${file.name}".`);
      }
    }

    if (incoming.length > remainingSlots) {
      setStatusError(`Only ${MAX_FILES} files can be attached per message.`);
    }

    if (accepted.length > 0) {
      setAttachments((prev) => [...prev, ...accepted]);
    }
  };

  const handleFileChange = async (e) => {
    await addFiles(e.target.files);
    e.target.value = '';
  };

  const handlePaste = async (e) => {
    const items = Array.from(e.clipboardData?.items || []);
    const pastedFiles = items
      .filter((item) => item.kind === 'file')
      .map((item) => item.getAsFile())
      .filter(Boolean);

    if (pastedFiles.length > 0) {
      e.preventDefault();
      await addFiles(pastedFiles);
    }
  };

  const removeAttachment = (id) => {
    setAttachments((prev) => {
      const target = prev.find((item) => item.id === id);
      if (target?.previewUrl) {
        URL.revokeObjectURL(target.previewUrl);
      }
      return prev.filter((item) => item.id !== id);
    });
  };

  const startMediaRecorder = async () => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === 'undefined') {
      setStatusError('Voice input is not supported in this browser.');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;
      audioChunksRef.current = [];
      cancelRecordingRef.current = false;

      const preferredTypes = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4'];
      const supportedType = preferredTypes.find((type) => MediaRecorder.isTypeSupported(type));
      const recorder = supportedType ? new MediaRecorder(stream, { mimeType: supportedType }) : new MediaRecorder(stream);

      recorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      recorder.onstop = async () => {
        const wasCancelled = cancelRecordingRef.current;
        const mimeType = recorder.mimeType || 'audio/webm';
        const chunks = audioChunksRef.current;
        audioChunksRef.current = [];
        mediaRecorderRef.current = null;
        releaseMediaStream();
        setIsRecording(false);

        if (wasCancelled || chunks.length === 0) return;

        const audioBlob = new Blob(chunks, { type: mimeType });
        if (audioBlob.size < 256) return;

        setIsTranscribing(true);
        try {
          const dataUrl = await readAsDataURL(audioBlob);
          const ext = mimeType.includes('mp4') ? 'm4a' : 'webm';
          const res = await axios.post(`${API_BASE_URL}/api/chat/transcribe`, {
            audioBase64: dataUrl,
            mimeType,
            filename: `voice.${ext}`
          });

          const transcribed = (res.data?.text || '').trim();
          if (transcribed) {
            setInput((prev) => {
              const base = prev.trim();
              return base ? `${base} ${transcribed}` : transcribed;
            });
            inputRef.current?.focus();
          } else {
            setStatusError('No speech was detected. Please try again.');
          }
        } catch {
          setStatusError('Could not transcribe voice recording. Please try again.');
        } finally {
          setIsTranscribing(false);
        }
      };

      mediaRecorderRef.current = recorder;
      recorder.start();
      setIsRecording(true);
    } catch (err) {
      releaseMediaStream();
      setIsRecording(false);
      if (err?.name === 'NotAllowedError' || err?.name === 'PermissionDeniedError') {
        setStatusError('Microphone permission denied. Please allow mic access.');
      } else {
        setStatusError('Unable to access microphone.');
      }
    }
  };

  const handleMicToggle = async () => {
    if (isTranscribing) return;

    if (isRecording) {
      stopVoiceInput(false);
      return;
    }

    setStatusError('');
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      await startMediaRecorder();
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = navigator.language || 'en-US';

      speechBaseTextRef.current = input.trim();
      usedSpeechResultRef.current = false;
      switchingToRecorderRef.current = false;

      recognition.onresult = (event) => {
        usedSpeechResultRef.current = true;
        let transcript = '';
        for (let i = 0; i < event.results.length; i += 1) {
          transcript += event.results[i][0].transcript;
        }
        const cleaned = transcript.trim();
        const base = speechBaseTextRef.current;
        setInput(base && cleaned ? `${base} ${cleaned}` : base || cleaned);
      };

      recognition.onerror = async (event) => {
        if (event.error === 'not-allowed') {
          setStatusError('Microphone permission denied. Please allow mic access.');
          setIsRecording(false);
          recognitionRef.current = null;
          return;
        }

        if (
          (event.error === 'network' || event.error === 'service-not-allowed') &&
          !usedSpeechResultRef.current
        ) {
          switchingToRecorderRef.current = true;
          try {
            recognition.abort();
          } catch {
            // Ignore abort error
          }
          recognitionRef.current = null;
          await startMediaRecorder();
          return;
        }

        if (event.error !== 'aborted' && event.error !== 'no-speech') {
          setStatusError('Voice recognition stopped unexpectedly.');
        }
      };

      recognition.onend = () => {
        recognitionRef.current = null;
        if (!switchingToRecorderRef.current) {
          setIsRecording(false);
          inputRef.current?.focus();
        }
      };

      recognitionRef.current = recognition;
      recognition.start();
      setIsRecording(true);
    } catch {
      await startMediaRecorder();
    }
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if ((!input.trim() && attachments.length === 0) || isTyping || isTranscribing) return;

    if (isRecording) {
      stopVoiceInput(false);
    }

    setStatusError('');
    const outgoingText = input.trim();
    const outgoingAttachments = attachments;

    const userMessage = {
      sender: user ? user.name : 'You',
      text: outgoingText,
      attachments: outgoingAttachments.map(({ id, name, type, size, isImage, dataUrl, previewUrl }) => ({
        id,
        name,
        type,
        size,
        isImage,
        preview: dataUrl || previewUrl || ''
      }))
    };

    const currentMessages = [...messages, userMessage];
    setMessages(currentMessages);
    setInput('');
    setAttachments([]);
    setIsTyping(true);

    try {
      const sanitizedHistory = messages.map((msg) => ({
        sender: msg.sender,
        text: msg.text,
        attachments: msg.attachments?.map(({ name, type, size }) => ({ name, type, size }))
      }));

      const payloadAttachments = outgoingAttachments.map(({ name, type, size, dataUrl, textContent }) => ({
        name,
        type,
        size,
        ...(dataUrl ? { dataUrl } : {}),
        ...(textContent ? { textContent } : {})
      }));

      const res = await axios.post(`${API_BASE_URL}/api/chat`, {
        message: outgoingText,
        history: sanitizedHistory,
        attachments: payloadAttachments
      });

      setMessages([...currentMessages, { sender: 'AirBook Agent', text: res.data.reply }]);
    } catch {
      setMessages([
        ...currentMessages,
        {
          sender: 'AirBook Agent',
          text: 'Sorry, I am having trouble connecting to the server right now. Please try again later.'
        }
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const canSend = (Boolean(input.trim()) || attachments.length > 0) && !isTyping && !isTranscribing;

  return (
    <div
      ref={containerRef}
      className={`live-chat-container ${isDragging ? 'is-dragging' : ''}`}
      style={{ right: `${position.right}px`, bottom: `${position.bottom}px` }}
    >
      {isOpen && (
        <div className="chat-window animate-pop-in">
          <div className="chat-header" onPointerDown={handleDragStart} title="Drag to move">
            <div className="chat-header-info">
              <span className="chat-status-dot"></span>
              <h4>AirBook Live Care</h4>
            </div>
            <button type="button" className="chat-close-btn" onClick={toggleChat} aria-label="Close chat">
              ✕
            </button>
          </div>

          <div className="chat-body">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`chat-bubble-wrapper ${msg.sender === 'Bot' || msg.sender === 'AirBook Agent' ? 'bot' : 'user'}`}
              >
                <span className="chat-sender-name">{msg.sender}</span>
                <div className="chat-bubble">
                  {msg.attachments && msg.attachments.length > 0 && (
                    <div className="chat-bubble-attachments">
                      {msg.attachments.map((att) =>
                        att.isImage && att.preview ? (
                          <img
                            key={att.id || att.name}
                            src={att.preview}
                            alt={att.name}
                            className="chat-bubble-image"
                          />
                        ) : (
                          <div key={att.id || att.name} className="chat-bubble-file">
                            <span className="chat-bubble-file-icon" aria-hidden="true">📄</span>
                            <span className="chat-bubble-file-name" title={att.name}>
                              {att.name}
                            </span>
                            <span className="chat-bubble-file-size">{formatFileSize(att.size)}</span>
                          </div>
                        )
                      )}
                    </div>
                  )}
                  {msg.text && <div className="chat-bubble-text">{msg.text}</div>}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="chat-bubble-wrapper bot">
                <span className="chat-sender-name">AirBook Agent</span>
                <div className="chat-bubble typing-indicator">
                  <span>.</span>
                  <span>.</span>
                  <span>.</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {statusError && (
            <div className="chat-status-banner" role="alert">
              <span>{statusError}</span>
              <button type="button" onClick={() => setStatusError('')} aria-label="Dismiss error">
                ✕
              </button>
            </div>
          )}

          {attachments.length > 0 && (
            <div className="chat-attachments-preview">
              {attachments.map((att) => (
                <div key={att.id} className="chat-attachment-chip" title={`${att.name} (${formatFileSize(att.size)})`}>
                  {att.isImage ? (
                    <img src={att.dataUrl} alt={att.name} className="chat-attachment-thumb" />
                  ) : (
                    <span className="chat-attachment-file-badge">
                      <span className="chat-attachment-icon" aria-hidden="true">📄</span>
                      <span className="chat-attachment-name">{att.name}</span>
                    </span>
                  )}
                  <button
                    type="button"
                    className="chat-attachment-remove"
                    onClick={() => removeAttachment(att.id)}
                    aria-label={`Remove ${att.name}`}
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          )}

          <form className="chat-input-area" onSubmit={handleSend}>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept="image/*,.pdf,.txt,.csv,.json,.md,.doc,.docx"
              onChange={handleFileChange}
              style={{ display: 'none' }}
            />

            <div className={`chat-input-pill ${isRecording ? 'is-recording' : ''}`}>
              <button
                type="button"
                className="chat-tool-btn"
                onClick={() => fileInputRef.current?.click()}
                disabled={isTyping || isTranscribing}
                title="Add files"
                aria-label="Add files"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
                </svg>
              </button>

              <input
                ref={inputRef}
                type="text"
                placeholder={
                  isRecording
                    ? 'Listening...'
                    : isTranscribing
                      ? 'Transcribing...'
                      : 'Type your message...'
                }
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onPaste={handlePaste}
                disabled={isTranscribing}
              />

              <button
                type="button"
                className={`chat-tool-btn chat-mic-btn ${isRecording ? 'recording' : ''}`}
                onClick={handleMicToggle}
                disabled={isTyping || isTranscribing}
                title={isRecording ? 'Stop voice input' : 'Voice input'}
                aria-label={isRecording ? 'Stop voice input' : 'Start voice input'}
              >
                {isRecording ? (
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                    <rect x="6" y="6" width="12" height="12" rx="2" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                    <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                    <line x1="12" y1="19" x2="12" y2="23" />
                    <line x1="8" y1="23" x2="16" y2="23" />
                  </svg>
                )}
              </button>
            </div>

            <button type="submit" className="chat-send-btn" disabled={!canSend} aria-label="Send message">
              ➤
            </button>
          </form>
        </div>
      )}

      {!isOpen && (
        <button
          type="button"
          className="chat-fab-btn"
          onPointerDown={handleDragStart}
          onClick={handleFabClick}
          title="Click to open or drag to move"
        >
          <span className="chat-icon">💬</span>
          <span className="chat-label">Help</span>
        </button>
      )}
    </div>
  );
};

export default LiveChat;
