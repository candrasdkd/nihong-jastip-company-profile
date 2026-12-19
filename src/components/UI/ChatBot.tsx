'use client';

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot, Loader2 } from 'lucide-react';
import { Language } from '../../types';
import { useChat } from '../../hooks/useChat';
import { renderText } from '../../utils/textUtils';

interface ChatBotProps {
  lang: Language;
}

const ChatBot: React.FC<ChatBotProps> = ({ lang }) => {
  const {
    isOpen,
    setIsOpen,
    messages,
    inputValue,
    setInputValue,
    isTyping,
    streamingText,
    messagesEndRef,
    handleSend,
    sendSuggestion,
    handoffToWhatsApp,
    hasUserMessage,
    chatData
  } = useChat(lang);

  const t = (id: string, en: string, jp: string) => (lang === 'id' ? id : lang === 'en' ? en : jp);

  // Tutup chat dengan tombol Esc.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setIsOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen, setIsOpen]);

  return (
    <div className="chatbot-wrapper">
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="chatbot-toggle"
        aria-label={isOpen ? (lang === 'id' ? 'Tutup chat' : lang === 'en' ? 'Close chat' : 'チャットを閉じる') : (lang === 'id' ? 'Buka chat Nihong AI' : lang === 'en' ? 'Open Nihong AI chat' : 'Nihong AIチャットを開く')}
        aria-expanded={isOpen}
      >
        <AnimatePresence mode="wait">
          {isOpen
            ? <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}><X size={28} /></motion.div>
            : <motion.div key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}><MessageCircle size={28} /></motion.div>}
        </AnimatePresence>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="chatbot-window"
          >
            {/* Header */}
            <div className="chatbot-header">
              <div className="chatbot-header-icon"><Bot size={24} /></div>
              <div className="chatbot-header-info">
                <h4>Nihong AI</h4>
                <div className="chatbot-header-status">
                  <div className="chatbot-status-dot" />
                  <span className="chatbot-status-text">Online</span>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="chatbot-messages">
              {messages.map((msg) => (
                <div key={msg.id} className={`chatbot-message-wrapper ${msg.sender}`}>
                  <div className="chatbot-message-bubble">
                    {renderText(msg.text)}
                  </div>
                  <span className="chatbot-message-time">
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              ))}

              {/* Loading indicator: tampil saat isTyping TAPI belum ada teks streaming */}
              {isTyping && !streamingText && (
                <div className="chatbot-typing-indicator" data-testid="typing-indicator">
                  <Loader2 size={16} className="chatbot-typing-spinner" />
                </div>
              )}

              {/* Streaming bubble: tampil saat typewriter sedang berjalan */}
              {streamingText && (
                <div className="chatbot-message-wrapper bot">
                  <div className="chatbot-message-bubble">
                    {renderText(streamingText)}
                    <span className="chatbot-cursor">▌</span>
                  </div>
                </div>
              )}
              {!hasUserMessage && !isTyping && (
                <div className="chatbot-suggestions">
                  {chatData.suggestions.map((q) => (
                    <button key={q} type="button" onClick={() => sendSuggestion(q)}>{q}</button>
                  ))}
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="chatbot-input-area">
              {hasUserMessage && (
                <button type="button" className="chatbot-handoff" onClick={handoffToWhatsApp}>
                  <MessageCircle size={14} /> {chatData.handoffLabel}
                </button>
              )}
              <div className="chatbot-input-container">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder={chatData.placeholder}
                  aria-label={t('Tulis pesan', 'Type a message', 'メッセージを入力')}
                  maxLength={600}
                  className="chatbot-input"
                />
                <button
                  onClick={handleSend}
                  disabled={!inputValue.trim() || isTyping}
                  className="chatbot-send-btn"
                  aria-label={t('Kirim pesan', 'Send message', '送信')}
                >
                  <Send size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ChatBot;