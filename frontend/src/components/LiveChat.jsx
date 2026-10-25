import { useState, useRef, useEffect, useContext } from 'react';
import axios from 'axios';
const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000').replace(/\/+$/, '');
import { AuthContext } from '../context/AuthContext';
import './LiveChat.css';

const LiveChat = () => {
  const { user } = useContext(AuthContext);
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'Bot', text: 'Hi there! Welcome to AirBook. How can I help you today?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const toggleChat = () => setIsOpen(!isOpen);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { sender: user ? user.name : 'You', text: input };
    const currentMessages = [...messages, userMessage];
    setMessages(currentMessages);
    setInput('');
    setIsTyping(true);

    try {
      const res = await axios.post(`${API_BASE_URL}/api/chat`, {
        message: input,
        history: messages
      });
      
      setMessages([...currentMessages, { sender: 'AirBook Agent', text: res.data.reply }]);
    } catch (err) {
      setMessages([...currentMessages, { 
        sender: 'AirBook Agent', 
        text: 'Sorry, I am having trouble connecting to the server right now. Please try again later.' 
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="live-chat-container">
      {isOpen && (
        <div className="chat-window animate-pop-in">
          <div className="chat-header">
            <div className="chat-header-info">
              <span className="chat-status-dot"></span>
              <h4>AirBook Live Care</h4>
            </div>
            <button className="chat-close-btn" onClick={toggleChat}>✕</button>
          </div>
          
          <div className="chat-body">
            {messages.map((msg, idx) => (
              <div key={idx} className={`chat-bubble-wrapper ${msg.sender === 'Bot' || msg.sender === 'AirBook Agent' ? 'bot' : 'user'}`}>
                <span className="chat-sender-name">{msg.sender}</span>
                <div className="chat-bubble">
                  {msg.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="chat-bubble-wrapper bot">
                <span className="chat-sender-name">AirBook Agent</span>
                <div className="chat-bubble typing-indicator">
                  <span>.</span><span>.</span><span>.</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form className="chat-input-area" onSubmit={handleSend}>
            <input 
              type="text" 
              placeholder="Type your message..." 
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit" className="chat-send-btn" disabled={!input.trim() || isTyping}>
              ➤
            </button>
          </form>
        </div>
      )}

      {!isOpen && (
        <button className="chat-fab-btn" onClick={toggleChat}>
          <span className="chat-icon">💬</span>
          <span className="chat-label">Help</span>
        </button>
      )}
    </div>
  );
};

export default LiveChat;
