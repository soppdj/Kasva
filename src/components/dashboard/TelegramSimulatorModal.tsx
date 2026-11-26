'use client';

import React, { useState, useRef, useEffect } from 'react';
import {
  X,
  Send,
  Bot,
  User,
  Sparkles,
  RefreshCw,
  CheckCheck,
  ChevronRight,
  Info,
  DollarSign,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';
import { useFinance } from '@/context/FinanceContext';
import { useAuth } from '@/context/AuthContext';

interface MessageItem {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  time: string;
}

interface TelegramSimulatorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TelegramSimulatorModal: React.FC<TelegramSimulatorModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { profile } = useAuth();
  const { processTelegramMessage, isAiAdvisorActive } = useFinance();
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [messages, setMessages] = useState<MessageItem[]>([
    {
      id: 'm0',
      sender: 'bot',
      text: `Halo ${profile?.full_name?.split(' ')[0] || 'Teman'}! 👋\n\nSelamat datang di **Kasva Telegram Bot**.\n\nKamu bisa langsung ketik pengeluaran atau pemasukan secara santai dalam bahasa Indonesia, misalnya:\n• *"beli bakso 15rb"*\n• *"kopi kenangan 28k"*\n• *"gajian 6.5jt"*\n\nAtau coba command cepat: \`/saldo\`, \`/hari ini\`, \`/budget\`, \`/bulan ini\`.`,
      time: '12:00',
    },
  ]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      setTimeout(scrollToBottom, 100);
    }
  }, [isOpen, messages, isTyping]);

  if (!isOpen) return null;

  const quickPrompts = [
    'beli bakso 15rb',
    'kopi kenangan 28k',
    'grab ke kantor 22.000',
    'gajian 6.5jt',
    'beli game steam 146rb',
    '/saldo',
    '/budget',
    '/bulan ini',
  ];

  const handleSend = async (textToSend?: string) => {
    const text = (textToSend || input).trim();
    if (!text) return;

    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const userMsg: MessageItem = {
      id: `u_${Date.now()}`,
      sender: 'user',
      text,
      time: timeStr,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate natural Telegram latency (400ms - 800ms)
    setTimeout(async () => {
      const res = await processTelegramMessage(text);
      const botMsg: MessageItem = {
        id: `b_${Date.now()}`,
        sender: 'bot',
        text: res.replyText,
        time: `${String(new Date().getHours()).padStart(2, '0')}:${String(new Date().getMinutes()).padStart(2, '0')}`,
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-lg bg-[#0F172A] border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[650px] max-h-[92vh]">
        {/* Telegram Header */}
        <div className="px-4 py-3 bg-[#131D36] border-b border-slate-700/70 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-electric-600 to-emerald-400 flex items-center justify-center text-white font-bold shadow-md">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-[#131D36]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-sm text-white">Kasva Bot</h3>
                <span className="px-1.5 py-0.5 rounded text-[9px] font-semibold bg-electric-500/20 text-electric-400 border border-electric-500/30">
                  Bot Resmi
                </span>
                {isAiAdvisorActive && (
                  <span className="px-1.5 py-0.5 rounded text-[9px] font-semibold bg-purple-500/20 text-purple-300 border border-purple-500/30 flex items-center gap-0.5">
                    <Sparkles className="w-2.5 h-2.5 text-purple-400" />
                    Gemini AI
                  </span>
                )}
              </div>
              <p className="text-[11px] text-emerald-400">
                {isTyping ? 'sedang mengetik...' : 'online · Telegram Simulator'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => {
                setMessages([
                  {
                    id: 'm_reset',
                    sender: 'bot',
                    text: 'Riwayat percakapan telah dibersihkan. Silakan ketik transaksi baru!',
                    time: 'Sekarang',
                  },
                ]);
              }}
              title="Reset Chat"
              className="p-1.5 text-slate-400 hover:text-slate-200 rounded-lg hover:bg-slate-800 transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Quick Suggestion Chips */}
        <div className="px-3 py-2 bg-[#0A0F1E] border-b border-slate-800/80 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider shrink-0 mr-1">
            Contoh:
          </span>
          {quickPrompts.map((p, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(p)}
              disabled={isTyping}
              className="text-[11px] px-2.5 py-1 rounded-full bg-slate-800 hover:bg-electric-600/30 hover:border-electric-500 text-slate-300 hover:text-electric-300 border border-slate-700 whitespace-nowrap transition-colors"
            >
              {p}
            </button>
          ))}
        </div>

        {/* Telegram Messages Canvas */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-[#090D1A] bg-opacity-95">
          {messages.map((m) => {
            const isUser = m.sender === 'user';
            return (
              <div
                key={m.id}
                className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs sm:text-sm whitespace-pre-wrap leading-relaxed shadow-md ${
                    isUser
                      ? 'bg-electric-600 text-white rounded-tr-sm'
                      : 'bg-[#18233D] text-slate-100 rounded-tl-sm border border-slate-700/60'
                  }`}
                >
                  {m.text}
                </div>
                <div className="flex items-center gap-1 px-1 mt-1">
                  <span className="text-[10px] text-slate-400">{m.time}</span>
                  {isUser && <CheckCheck className="w-3.5 h-3.5 text-electric-400" />}
                </div>
              </div>
            );
          })}

          {isTyping && (
            <div className="flex items-center gap-1.5 bg-[#18233D] border border-slate-700/60 px-3.5 py-2 rounded-2xl rounded-tl-sm w-fit">
              <span className="w-1.5 h-1.5 rounded-full bg-electric-400 animate-bounce" />
              <span className="w-1.5 h-1.5 rounded-full bg-electric-400 animate-bounce [animation-delay:0.2s]" />
              <span className="w-1.5 h-1.5 rounded-full bg-electric-400 animate-bounce [animation-delay:0.4s]" />
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div className="p-3 bg-[#131D36] border-t border-slate-700/80">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ketik 'beli bensin 30rb' atau '/saldo'..."
              className="flex-1 bg-[#0A0F1E] border border-slate-700 text-sm text-slate-100 placeholder:text-slate-400 rounded-xl px-4 py-2.5 focus:outline-none focus:border-electric-500 transition-colors"
            />
            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              className="p-2.5 rounded-xl bg-electric-600 hover:bg-electric-500 disabled:opacity-50 disabled:hover:bg-electric-600 text-white shadow-glow-blue transition-all"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
          <div className="flex items-center justify-between mt-2 px-1 text-[10px] text-slate-400">
            <span>✨ Terintegrasi real-time dengan saldo dashboard & AI Advisor</span>
            <span>Tekan Enter ↵</span>
          </div>
        </div>
      </div>
    </div>
  );
};
