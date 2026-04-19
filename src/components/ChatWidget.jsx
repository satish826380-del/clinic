import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiX, FiSend } from 'react-icons/fi'
import { RiRobot2Fill } from 'react-icons/ri'
import { HiSparkles } from 'react-icons/hi2'

const WELCOME = "Hello! I'm VitaCare's AI assistant. Ask me about our services, timings, doctors, or book an appointment!"

const QUICK = ['Clinic Timings?', 'Book Appointment', 'Our Services', 'Find a Doctor']

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [msgs, setMsgs] = useState([{ role: 'bot', text: WELCOME }])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const scroller = useRef(null)

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: 'smooth' })
  }, [msgs, typing, open])

  const send = async (text) => {
    const q = text.trim()
    if (!q) return

    if (q.toLowerCase() === 'book appointment') {
      window.location.href = '#contact'
      setOpen(false)
      return
    }

    const updatedMsgs = [...msgs, { role: 'user', text: q }]
    setMsgs(updatedMsgs)
    setInput('')
    setTyping(true)

    try {
      const apiKey = import.meta.env.VITE_OPENROUTER_API_KEY;
      const model = import.meta.env.VITE_OPENROUTER_MODEL || 'openai/gpt-oss-120b';
      
      if (!apiKey) {
        throw new Error("Missing OpenRouter API Key in environment variables.");
      }

      const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'HTTP-Referer': window.location.href,
          'X-Title': 'VitaCare Clinic',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: model,
          messages: [
            { role: 'system', content: 'You are the VitaCare Clinic AI Assistant. Keep responses concise, warm, and professional. DO NOT use markdown, asterisks, or any special formatting symbols. Provide clear, completely plain text, and to-the-point answers about services, doctors, and bookings.' },
            ...updatedMsgs.map(m => ({
              role: m.role === 'bot' ? 'assistant' : 'user',
              content: m.text
            }))
          ]
        })
      });

      const data = await res.json();
      
      if (data.choices && data.choices[0]) {
        setMsgs(prev => [...prev, { role: 'bot', text: data.choices[0].message.content }]);
      } else {
        setMsgs(prev => [...prev, { role: 'bot', text: "I'm having trouble connecting right now. Please try again later." }]);
      }
    } catch (err) {
      console.error("Chat API Error:", err);
      // Fallback response inside error block
      setMsgs(prev => [...prev, { role: 'bot', text: "I'm offline at the moment. Please call +91 98765 43210 for immediate assistance." }]);
    } finally {
      setTyping(false)
    }
  }

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setOpen(v => !v)}
        aria-label="Open chat"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[60] flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-gradient-to-br from-gold to-gold-dark text-navy shadow-2xl transition-all hover:scale-110"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-gold/40" />
        <span className="relative">{open ? <FiX size={20} /> : <RiRobot2Fill size={20} />}</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-20 sm:bottom-24 right-2 sm:right-6 z-[60] flex h-[min(480px,calc(100vh-6rem))] sm:h-[560px] w-[calc(100vw-1rem)] sm:w-[92vw] max-w-[400px] flex-col overflow-hidden rounded-2xl sm:rounded-3xl border border-white/10 bg-navy-light shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center gap-3 border-b border-white/10 bg-navy p-3 sm:p-4 text-white">
              <div className="relative flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-gradient-to-br from-gold to-teal">
                <HiSparkles className="text-navy" size={18} />
                <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full border-2 border-navy bg-emerald-400" />
              </div>
              <div>
                <div className="font-display text-sm sm:text-base">VitaCare AI Assistant</div>
                <div className="flex items-center gap-1.5 text-[9px] sm:text-[10px] uppercase tracking-widest text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Online
                </div>
              </div>
            </div>

            {/* Messages */}
            <div ref={scroller} className="flex-1 space-y-3 overflow-y-auto bg-navy-dark p-3 sm:p-4">
              {msgs.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`whitespace-pre-line max-w-[85%] sm:max-w-[80%] rounded-2xl px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm leading-relaxed ${
                      m.role === 'user'
                        ? 'rounded-br-sm bg-gold text-navy'
                        : 'rounded-bl-sm border border-gold/20 bg-navy-light/80 text-white/90'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
              {typing && (
                <div className="flex">
                  <div className="flex gap-1 rounded-2xl rounded-bl-sm border border-gold/20 bg-navy-light/80 px-4 py-3">
                    {[0,1,2].map(i => (
                      <span key={i} style={{ animationDelay: `${i * 0.15}s` }}
                        className="h-2 w-2 animate-bounce-dot rounded-full bg-gold/60" />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Quick chips */}
            <div className="flex flex-wrap gap-1.5 sm:gap-2 border-t border-white/10 bg-navy p-2 sm:p-3">
              {QUICK.map(q => (
                <button
                  key={q}
                  onClick={() => send(q)}
                  className="rounded-full border border-gold/40 bg-gold/10 px-2.5 sm:px-3 py-1 text-[10px] sm:text-xs text-gold hover:bg-gold hover:text-navy transition"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => { e.preventDefault(); send(input) }}
              className="flex items-center gap-2 border-t border-white/10 bg-navy p-2 sm:p-3"
            >
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Type your question..."
                className="flex-1 rounded-full border border-white/10 bg-navy-dark px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm text-white placeholder-white/40 outline-none focus:border-gold/60"
              />
              <button type="submit" className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full bg-gold text-navy hover:animate-glow">
                <FiSend size={14} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
