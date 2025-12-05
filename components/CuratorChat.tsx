import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Sparkles, Bot } from 'lucide-react';
import { ChatMessage } from '../types';
import { sendMessageToGemini, initializeChat } from '../services/gemini';
import { GenerateContentResponse } from '@google/genai';

interface CuratorChatProps {
  isOpen: boolean;
  onClose: () => void;
}

const CuratorChat: React.FC<CuratorChatProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize chat on mount or open
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      initializeChat();
      setMessages([{
        id: 'welcome',
        role: 'model',
        text: 'Hello. I am the MoMA Digital Curator. How can I assist you in finding the perfect book today?',
        timestamp: Date.now()
      }]);
    }
  }, [isOpen, messages.length]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const stream = await sendMessageToGemini(userMsg.text);
      
      let fullResponseText = '';
      const botMsgId = (Date.now() + 1).toString();
      
      // Add a placeholder message for the bot that we will update
      setMessages(prev => [...prev, {
        id: botMsgId,
        role: 'model',
        text: '',
        timestamp: Date.now()
      }]);

      for await (const chunk of stream) {
          const content = chunk as GenerateContentResponse;
          if (content.text) {
              fullResponseText += content.text;
              setMessages(prev => prev.map(msg => 
                  msg.id === botMsgId ? { ...msg, text: fullResponseText } : msg
              ));
          }
      }
    } catch (error) {
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'model',
        text: "I apologize, but I'm having trouble connecting to the archives momentarily. Please try again.",
        timestamp: Date.now()
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-y-0 right-0 w-full md:w-[450px] bg-white shadow-2xl z-[60] flex flex-col border-l border-gray-100 transform transition-transform duration-300 ease-in-out">
      {/* Header */}
      <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-black text-white">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-white/20 rounded-full">
            <Sparkles size={18} className="text-white" />
          </div>
          <div>
            <h2 className="font-bold text-sm uppercase tracking-wider">Digital Curator</h2>
            <p className="text-[10px] text-gray-300">Powered by Gemini AI</p>
          </div>
        </div>
        <button onClick={onClose} className="hover:bg-white/20 p-2 rounded-full transition-colors">
          <X size={20} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-grow overflow-y-auto p-6 space-y-6 bg-gray-50">
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`
              max-w-[85%] p-4 text-sm leading-relaxed
              ${msg.role === 'user' 
                ? 'bg-black text-white rounded-t-2xl rounded-bl-2xl' 
                : 'bg-white text-gray-800 border border-gray-100 shadow-sm rounded-t-2xl rounded-br-2xl'}
            `}>
              {msg.role === 'model' && (
                <div className="flex items-center gap-2 mb-2 text-xs font-bold text-gray-400 uppercase tracking-wider">
                    <Bot size={12} /> Curator
                </div>
              )}
              {msg.text}
            </div>
          </div>
        ))}
        {isLoading && (
            <div className="flex justify-start">
                 <div className="bg-white p-4 rounded-2xl border border-gray-100 flex gap-1">
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></span>
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-75"></span>
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-150"></span>
                 </div>
            </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 bg-white border-t border-gray-100">
        <div className="relative">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about art movements, specific artists, or gifts..."
            className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-4 pr-12 py-3 text-sm focus:outline-none focus:border-black resize-none h-14"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="absolute right-2 top-2 p-2 text-gray-400 hover:text-black disabled:opacity-50 transition-colors"
          >
            <Send size={18} />
          </button>
        </div>
        <p className="text-[10px] text-gray-400 text-center mt-2">
            The curator can make mistakes. Please verify important information.
        </p>
      </div>
    </div>
  );
};

export default CuratorChat;