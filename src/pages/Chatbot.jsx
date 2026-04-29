import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Send, Sparkles, FileText, Share2, ChevronRight, Lightbulb, Zap } from 'lucide-react';
import Layout from '../components/layout/Layout';
import './Chatbot.css';

const Chatbot = () => {
  const [messages, setMessages] = useState([
    { 
      id: 1, 
      sender: 'bot', 
      text: "Good morning, Alex! I see you've completed your IT setup. How are you feeling about starting your first project with the Engineering team today?",
      time: '09:40 AM'
    },
    { 
      id: 2, 
      sender: 'user', 
      text: "Hi! Feeling a bit nervous but excited. I'm not sure where to find the technical documentation for the new API architecture though.",
      time: '09:41 AM'
    },
    { 
      id: 3, 
      sender: 'bot', 
      text: "No problem at all! Nervousness is part of the journey. Here are the links you'll need to get started:",
      time: '09:41 AM',
      links: [
        { title: 'Engineering Wiki: API v3', type: 'doc', color: '#8126cf' },
        { title: 'GitHub Repo: Main-Svc', type: 'code', color: '#006382' }
      ],
      prompt: 'Would you like me to schedule a 15-minute sync with your mentor, Sarah, to walk through these?'
    }
  ]);

  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (text) => {
    const messageText = text || input;
    if (!messageText.trim()) return;

    const newMessage = {
      id: messages.length + 1,
      sender: 'user',
      text: messageText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, newMessage]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, {
        id: prev.length + 1,
        sender: 'bot',
        text: getBotResponse(messageText),
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    }, 1500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleSend();
  };

  return (
    <Layout title="Easey AI" showBack={true}>
      <div className="cb-page">
        {/* Chat Messages */}
        <div className="cb-messages">
          <div className="cb-date-pill">
            <span>Today — Day 4 of Onboarding</span>
          </div>

          {/* Bot intro card */}
          <div className="cb-intro-card">
            <div className="cb-intro-icon">
              <Sparkles size={20} />
            </div>
            <div className="cb-intro-text">
              <strong>Easey</strong> — your AI onboarding concierge. I can help with docs, scheduling, FAQs, and navigating your first week.
            </div>
          </div>

          <div className="cb-thread">
            <AnimatePresence initial={false}>
              {messages.map(msg => (
                <motion.div 
                  key={msg.id} 
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`cb-msg ${msg.sender}`}
                >
                  {msg.sender === 'bot' && (
                    <div className="cb-avatar">
                      <Sparkles size={14} />
                    </div>
                  )}
                  <div className="cb-bubble-wrap">
                    <div className={`cb-bubble ${msg.sender}`}>
                      <p>{msg.text}</p>
                      
                      {msg.links && (
                        <div className="cb-links">
                          {msg.links.map((link, idx) => (
                            <div key={idx} className="cb-link-card">
                              <div className="cb-link-icon" style={{ background: `${link.color}14`, color: link.color }}>
                                {link.type === 'doc' ? <FileText size={16} /> : <Share2 size={16} />}
                              </div>
                              <span className="cb-link-title">{link.title}</span>
                              <ChevronRight size={14} className="cb-link-arrow" />
                            </div>
                          ))}
                        </div>
                      )}

                      {msg.prompt && (
                        <div className="cb-prompt-card">
                          <Lightbulb size={14} />
                          <span>{msg.prompt}</span>
                        </div>
                      )}
                    </div>
                    <span className="cb-time">
                      {msg.sender === 'user' ? `Read · ${msg.time}` : msg.time}
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Typing indicator */}
            {isTyping && (
              <motion.div 
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="cb-msg bot"
              >
                <div className="cb-avatar">
                  <Sparkles size={14} />
                </div>
                <div className="cb-typing">
                  <span></span><span></span><span></span>
                </div>
              </motion.div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestions */}
          <div className="cb-suggestions">
            {['Yes, schedule sync', "I'll check docs first", 'Where is Sarah?'].map(text => (
              <button 
                key={text}
                className="cb-suggest-pill"
                onClick={() => handleSend(text)}
              >
                {text}
              </button>
            ))}
          </div>
        </div>

        {/* Input Dock */}
        <div className="cb-dock">
          <form className="cb-input-bar" onSubmit={handleSubmit}>
            <input 
              ref={inputRef}
              type="text" 
              placeholder="Ask Easey anything..." 
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit" className="cb-send-btn" disabled={!input.trim()}>
              <Send size={18} />
            </button>
          </form>
        </div>
      </div>
    </Layout>
  );
};

function getBotResponse(input) {
  const lower = input.toLowerCase();
  if (lower.includes('schedule') || lower.includes('sync') || lower.includes('yes')) {
    return "Done! I've scheduled a 15-minute sync with Sarah Chen at 2:30 PM today. You'll get a calendar invite shortly. She's great at walking through the API architecture — you're in good hands! 🤝";
  }
  if (lower.includes('docs') || lower.includes('check') || lower.includes('documentation')) {
    return "Smart choice! The Engineering Wiki has a great getting-started guide. Start with the 'API v3 Overview' section — it covers authentication, endpoints, and rate limiting. Let me know if anything is unclear! 📚";
  }
  if (lower.includes('sarah') || lower.includes('where') || lower.includes('mentor')) {
    return "Sarah Chen is your engineering buddy! She sits on the 3rd floor near the coffee station (desk 3-14). She's usually available between 10 AM - 4 PM. Want me to ping her on Slack for you? 💬";
  }
  if (lower.includes('help') || lower.includes('stuck')) {
    return "I'm here for you! I can help with: finding documents, scheduling meetings, answering HR questions, navigating the office, or connecting you with teammates. What do you need? ✨";
  }
  return "Got it! I've noted that down. Is there anything else I can help you with today? Remember, no question is too small during your first week! 😊";
}

export default Chatbot;
