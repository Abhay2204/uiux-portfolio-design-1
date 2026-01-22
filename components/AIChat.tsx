import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Sparkles } from 'lucide-react';
import { ChatMessage } from '../types';
import { sendMessageToGemini } from '../services/gemini';

export const AIChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: 'Welcome. I am the digital concierge. Ask me about our design philosophy or availability.',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const responseText = await sendMessageToGemini(messages, userMsg.text);
      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Orb Button */}
      <button 
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-8 right-8 z-50 group transition-all duration-500 ${isOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100'}`}
      >
        <div className="relative flex items-center justify-center w-14 h-14 rounded-full bg-stone-100/10 backdrop-blur-md border border-stone-100/20 shadow-[0_0_30px_rgba(255,255,255,0.1)] overflow-hidden group-hover:scale-110 transition-transform">
           <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent animate-spin-slow" />
           <Sparkles className="w-5 h-5 text-white" />
        </div>
      </button>

      {/* Glass Chat Interface */}
      <div className={`fixed bottom-8 right-8 z-50 w-[90vw] md:w-[380px] h-[500px] bg-black/40 backdrop-blur-xl border border-white/10 shadow-2xl rounded-2xl flex flex-col transition-all duration-500 origin-bottom-right ${isOpen ? 'scale-100 opacity-100' : 'scale-75 opacity-0 pointer-events-none translate-y-20'}`}>
        
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-white/5">
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_10px_#10b981]"></div>
            <span className="text-xs uppercase tracking-[0.2em] text-stone-300">Concierge</span>
          </div>
          <button onClick={() => setIsOpen(false)} className="text-stone-500 hover:text-white transition-colors">
            <X size={16} />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 hide-scrollbar">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] text-sm leading-relaxed font-light ${
                msg.role === 'user' 
                  ? 'text-white text-right' 
                  : 'text-stone-300'
              }`}>
                {msg.text}
              </div>
            </div>
          ))}
          {isLoading && (
             <div className="text-stone-500 text-xs animate-pulse">Thinking...</div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <form onSubmit={handleSubmit} className="p-4 border-t border-white/5">
          <div className="relative group">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your inquiry..."
              className="w-full bg-white/5 text-stone-100 p-4 pr-12 rounded-lg focus:outline-none focus:bg-white/10 transition-colors placeholder-stone-600 text-xs tracking-wide"
            />
            <button 
              type="submit" 
              disabled={isLoading}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-500 hover:text-white disabled:opacity-50 transition-colors"
            >
              <Send size={14} />
            </button>
          </div>
        </form>
      </div>
    </>
  );
};