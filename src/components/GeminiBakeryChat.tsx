import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, X, Bot, User, Sparkles, Zap, Brain, Minimize2, Maximize2 } from 'lucide-react';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: string;
}

export const GeminiBakeryChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedModel, setSelectedModel] = useState<'gemini-3.8-flash' | 'gemini-3.1-flash-lite' | 'gemini-4-argon'>('gemini-3.8-flash');
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-msg',
      role: 'model',
      content: 'Bonjour! I am Chef Antoine, Master Pâtissier at Crème & Crumb. How may I assist your palate today? Whether you are pairing sourdough with fine cheese, designing a custom tiered cake, or asking about our stoneground grains, I am at your service.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = async (textToSend?: string) => {
    const text = textToSend || input.trim();
    if (!text || isLoading) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const newHistory = [...messages, userMessage];
    setMessages(newHistory);
    if (!textToSend) setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newHistory.map((m) => ({
            role: m.role,
            content: m.content,
          })),
          model: selectedModel,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to receive response from Chef Antoine.');
      }

      const botMessage: ChatMessage = {
        id: `bot-${Date.now()}`,
        role: 'model',
        content: data.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (err: any) {
      const errorMessage: ChatMessage = {
        id: `err-${Date.now()}`,
        role: 'model',
        content: `Pardonnez-moi! ${err.message || 'I had a momentary distraction by the oven timers. Please try again.'}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const QUICK_QUESTIONS = [
    'What sourdough pairs best with cheeses?',
    'How do I properly store & reheat croissants?',
    'How many guests does a 3-tier cake serve?',
    'Tell me about your 48h fermentation starter.',
  ];

  return (
    <>
      {/* Floating Concierge Launcher Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          aria-label="Open Chef Antoine Bakery Concierge"
          className="fixed bottom-6 left-6 z-40 flex items-center gap-2.5 px-4 py-3 bg-[#1B0D07] hover:bg-[#2B170E] text-[#FAF6F0] rounded-full border border-[#D4A373]/50 shadow-2xl transition-all hover:scale-105 active:scale-95 cursor-pointer group"
        >
          <div className="w-8 h-8 rounded-full bg-[#C59B27] text-[#1B0D07] flex items-center justify-center font-serif font-bold text-sm">
            A
          </div>
          <div className="text-left hidden sm:block">
            <p className="text-xs font-semibold text-[#FAF6F0] group-hover:text-[#F3D082] transition-colors leading-tight">
              Chef Antoine
            </p>
            <p className="text-[10px] text-[#FAF6F0]/60 leading-tight">Master Pâtissier AI</p>
          </div>
          <Sparkles className="w-4 h-4 text-[#F3D082]" />
        </button>
      )}

      {/* Chat Window Drawer / Modal */}
      {isOpen && (
        <div className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-50 w-[95vw] sm:w-[420px] h-[580px] max-h-[85vh] bg-[#FAF6F0] text-[#2B170E] rounded-sm shadow-2xl border border-[#D4A373]/40 flex flex-col overflow-hidden">
          {/* Header */}
          <div className="p-4 bg-[#1B0D07] text-[#FAF6F0] border-b border-[#D4A373]/30 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#C59B27] text-[#1B0D07] flex items-center justify-center font-serif font-bold text-base shadow-sm">
                A
              </div>
              <div>
                <h3 className="font-serif text-lg font-medium text-[#FAF6F0] leading-tight">
                  Chef Antoine
                </h3>
                <p className="text-[10px] text-[#D4A373] uppercase tracking-wider">
                  Crème & Crumb Concierge
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {/* Model Selector */}
              <select
                value={selectedModel}
                onChange={(e) => setSelectedModel(e.target.value as any)}
                aria-label="Select Gemini model"
                className="bg-[#2B170E] text-[10px] text-[#FAF6F0] border border-[#D4A373]/30 rounded-xs px-2 py-1 focus:outline-none"
              >
                <option value="gemini-3.8-flash">3.8 Flash (Balanced)</option>
                <option value="gemini-3.1-flash-lite">3.1 Lite (Fast)</option>
                <option value="gemini-4-argon">4 Argon (Complex)</option>
              </select>

              <button
                onClick={() => setIsOpen(false)}
                aria-label="Close concierge"
                className="p-1 text-[#FAF6F0]/70 hover:text-white rounded-sm transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Messages Scroll Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-[#FAF6F0]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2.5 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.role === 'model' && (
                  <div className="w-7 h-7 rounded-full bg-[#1B0D07] text-[#D4A373] flex items-center justify-center shrink-0 mt-0.5 text-xs font-serif font-bold border border-[#D4A373]/30">
                    A
                  </div>
                )}

                <div
                  className={`max-w-[82%] p-3 rounded-sm text-xs leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-[#1B0D07] text-[#FAF6F0] rounded-tr-none'
                      : 'bg-white text-[#2B170E] border border-[#D4A373]/25 shadow-xs rounded-tl-none'
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.content}</p>
                  <span
                    className={`block text-[9px] mt-1 text-right ${
                      msg.role === 'user' ? 'text-[#FAF6F0]/50' : 'text-[#2B170E]/40'
                    }`}
                  >
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-2.5 justify-start">
                <div className="w-7 h-7 rounded-full bg-[#1B0D07] text-[#D4A373] flex items-center justify-center shrink-0 text-xs font-serif font-bold">
                  A
                </div>
                <div className="bg-white border border-[#D4A373]/25 p-3 rounded-sm text-xs text-[#2B170E]/70 flex items-center gap-1.5 shadow-xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C59B27] animate-ping" />
                  <span>Chef Antoine is drafting pairing advice...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Inquiry Buttons */}
          <div className="px-3 py-2 bg-[#F4EFEB] border-t border-[#D4A373]/20 flex gap-1.5 overflow-x-auto whitespace-nowrap">
            {QUICK_QUESTIONS.map((q, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSend(q)}
                disabled={isLoading}
                className="px-2.5 py-1 text-[10px] font-medium text-[#2B170E]/80 bg-white hover:bg-[#FAF6F0] border border-[#D4A373]/30 rounded-xs transition-colors cursor-pointer shrink-0"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 bg-white border-t border-[#D4A373]/30 flex gap-2 items-center"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask Chef Antoine about bread, cakes, or pairings..."
              className="flex-1 px-3 py-2 text-xs bg-[#FAF6F0] border border-[#D4A373]/30 rounded-sm text-[#2B170E] placeholder-[#2B170E]/40 focus:outline-none focus:border-[#C59B27]"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="p-2 bg-[#C59B27] hover:bg-[#D4A373] disabled:opacity-50 text-[#1B0D07] rounded-sm transition-colors cursor-pointer shrink-0 shadow-sm"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
};
