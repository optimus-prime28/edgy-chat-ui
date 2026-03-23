import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Trash2, Moon, Sun, Terminal } from 'lucide-react';
import { getAiResponse } from './lib/ai-logic';
import { cn } from './lib/utils';

export default function App() {
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem('edgy-chat-history');
    return saved ? JSON.parse(saved) : [
      { id: '1', role: 'ai', text: 'what do you want.' }
    ];
  });
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    localStorage.setItem('edgy-chat-history', JSON.stringify(messages));
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = async (e) => {
    e?.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMsg = { id: Date.now().toString(), role: 'user', text: input.trim() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    const replyText = await getAiResponse(userMsg.text);
    
    setIsTyping(false);
    setMessages(prev => [...prev, { id: (Date.now() + 1).toString(), role: 'ai', text: replyText }]);
  };

  const handleClear = () => {
    if (confirm('Wipe chat history?')) {
      setMessages([{ id: Date.now().toString(), role: 'ai', text: 'finally. peace and quiet.' }]);
    }
  };

  return (
    <div className={cn(
      "min-h-screen transition-colors duration-500 flex flex-col items-center justify-center p-4 sm:p-8 font-sans",
      isDark ? "bg-[var(--color-edgy-bg)] text-[var(--color-edgy-text)]" : "bg-[#f4f4f5] text-[#18181b]"
    )}>
      
      <div className={cn(
        "w-full max-w-2xl h-[85vh] flex flex-col rounded-[2.5rem] overflow-hidden shadow-2xl transition-colors duration-500 border relative",
        isDark ? "bg-[var(--color-edgy-card)] border-[var(--color-edgy-border)] shadow-black/80" : "bg-white border-gray-200 shadow-gray-200"
      )}>
        
        {/* Header */}
        <header className={cn(
          "px-8 py-5 flex items-center justify-between border-b transition-colors z-10 backdrop-blur-md absolute top-0 left-0 right-0",
          isDark ? "border-[var(--color-edgy-border)] bg-[var(--color-edgy-card)]/90" : "border-gray-100 bg-white/90"
        )}>
          <div className="flex items-center gap-4">
            <div className={cn(
              "w-12 h-12 rounded-2xl flex items-center justify-center -rotate-3 transition-transform hover:rotate-6 shadow-inner",
              isDark ? "bg-[var(--color-edgy-human)] text-[var(--color-edgy-dim)]" : "bg-gray-100 text-gray-500"
            )}>
              <Terminal size={22} />
            </div>
            <div>
              <h1 className="font-bold text-xl leading-tight tracking-tight">CS_Student_v2</h1>
              <p className={cn("text-xs font-mono uppercase tracking-widest mt-1 font-bold transition-opacity", 
                isTyping ? "animate-pulse" : "",
                isDark ? "text-[var(--color-edgy-brand)]" : "text-blue-600"
              )}>
                {isTyping ? "Typing..." : "Online"}
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={handleClear} className={cn("p-2.5 rounded-xl transition-colors", isDark ? "hover:bg-[var(--color-edgy-human)] text-gray-500 hover:text-white" : "hover:bg-gray-100 text-gray-400 hover:text-black")}>
              <Trash2 size={18} />
            </button>
            <button onClick={() => setIsDark(!isDark)} className={cn("p-2.5 rounded-xl transition-colors", isDark ? "hover:bg-[var(--color-edgy-human)] text-gray-500 hover:text-white" : "hover:bg-gray-100 text-gray-400 hover:text-black")}>
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </header>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto px-6 pt-28 pb-6 space-y-6 scroll-smooth mt-8">
          <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className={cn(
                  "max-w-[85%] md:max-w-[75%] flex flex-col",
                  msg.role === 'user' ? "ml-auto items-end" : "mr-auto items-start"
                )}
              >
                <div className={cn(
                  "px-5 py-3.5 text-[0.95rem] leading-relaxed shadow-sm",
                  msg.role === 'user' 
                    ? (isDark ? "bg-[var(--color-edgy-brand)] text-white/95 rounded-[1.5rem] rounded-br-[0.25rem]" : "bg-blue-600 text-white rounded-[1.5rem] rounded-br-[0.25rem]") 
                    : (isDark ? "bg-[var(--color-edgy-human)] text-white/80 rounded-[1.5rem] rounded-tl-[0.25rem] border border-white/5" : "bg-gray-100 text-gray-800 rounded-[1.5rem] rounded-tl-[0.25rem]")
                )}>
                  {msg.text}
                </div>
              </motion.div>
            ))}
            
            {isTyping && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                className="mr-auto items-start flex"
              >
                 <div className={cn(
                   "px-5 py-4 rounded-[1.5rem] rounded-tl-[0.25rem] flex gap-1.5 items-center",
                   isDark ? "bg-[var(--color-edgy-human)] border border-white/5" : "bg-gray-100"
                 )}>
                   <motion.div animate={{ y: [0,-4,0] }} transition={{ repeat: Infinity, duration: 0.8, delay: 0 }} className="w-1.5 h-1.5 rounded-full bg-gray-500" />
                   <motion.div animate={{ y: [0,-4,0] }} transition={{ repeat: Infinity, duration: 0.8, delay: 0.2 }} className="w-1.5 h-1.5 rounded-full bg-gray-500" />
                   <motion.div animate={{ y: [0,-4,0] }} transition={{ repeat: Infinity, duration: 0.8, delay: 0.4 }} className="w-1.5 h-1.5 rounded-full bg-gray-500" />
                 </div>
              </motion.div>
            )}
          </AnimatePresence>
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className={cn(
          "p-4 sm:p-6 pb-6 w-full z-10 transition-colors",
          isDark ? "bg-[var(--color-edgy-card)] border-t border-[var(--color-edgy-border)]" : "bg-white border-t border-gray-100"
        )}>
          <form onSubmit={handleSend} className="relative flex items-center">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="type something..."
              className={cn(
                "w-full pl-6 pr-14 py-4 rounded-2xl outline-none transition-all placeholder:text-gray-500 font-medium",
                isDark 
                  ? "bg-[var(--color-edgy-bg)] border border-[var(--color-edgy-border)] text-white focus:border-[var(--color-edgy-brand)]/50 focus:bg-black/20" 
                  : "bg-gray-50 border border-gray-200 text-gray-800 focus:border-blue-400 focus:bg-white"
              )}
            />
            <button 
              type="submit"
              disabled={!input.trim() || isTyping}
              className={cn(
                "absolute right-2 w-10 h-10 flex items-center justify-center rounded-xl transition-all",
                input.trim() && !isTyping 
                  ? (isDark ? "bg-[var(--color-edgy-brand)] text-white hover:scale-105 active:scale-95" : "bg-blue-600 text-white hover:scale-105 active:scale-95 shadow-md shadow-blue-600/20")
                  : (isDark ? "bg-[var(--color-edgy-human)] text-gray-600 cursor-not-allowed" : "bg-gray-200 text-gray-400 cursor-not-allowed")
              )}
            >
              <Send size={16} className={input.trim() && !isTyping ? "-ml-0.5 mt-0.5" : ""} />
            </button>
          </form>
          <p className="text-center text-[10px] mt-4 font-mono text-gray-500 opacity-50 uppercase tracking-widest font-bold">Powered by Caffeine and Stack Overflow</p>
        </div>

      </div>
    </div>
  );
}
