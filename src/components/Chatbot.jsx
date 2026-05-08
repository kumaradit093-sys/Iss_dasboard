import { useState, useRef, useEffect } from 'react'
import { Bot, X, Send, Trash2, Minimize2, Maximize2, Loader2 } from 'lucide-react'
import { useData } from '../context/DataContext'
import { askChatbot } from '../api/chatApi'
import toast from 'react-hot-toast'

function TypingIndicator() {
  return (
    <div className="flex items-end gap-2">
      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-sky-400 to-indigo-500 flex items-center justify-center flex-shrink-0 text-sm">
        🤖
      </div>
      <div className="glass px-4 py-3 rounded-2xl rounded-bl-sm border border-white/10 flex gap-1.5 items-center">
        {[0, 1, 2].map(i => (
          <span
            key={i}
            className="w-2 h-2 rounded-full bg-sky-400"
            style={{ animation: `typing 1.2s ease-in-out ${i * 0.2}s infinite` }}
          />
        ))}
      </div>
    </div>
  )
}

function Message({ msg }) {
  const isUser = msg.role === 'user'
  return (
    <div className={`flex items-end gap-2 ${isUser ? 'flex-row-reverse' : 'flex-row'} animate-slide-up`}>
      <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-sm
        ${isUser ? 'bg-gradient-to-br from-sky-400 to-indigo-500' : 'bg-gradient-to-br from-sky-400 to-indigo-500'}`}>
        {isUser ? '👤' : '🤖'}
      </div>
      <div className={`max-w-[78%] px-4 py-3 rounded-2xl text-sm leading-relaxed border
        ${isUser
          ? 'bg-gradient-to-br from-sky-500/30 to-indigo-500/30 border-sky-400/30 rounded-br-sm text-[var(--text-primary)]'
          : 'glass border-white/10 rounded-bl-sm text-[var(--text-primary)]'
        }`}>
        {msg.content}
        <p className="text-[10px] text-[var(--text-secondary)] mt-1.5">
          {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </p>
      </div>
    </div>
  )
}

const SUGGESTIONS = [
  "Where is the ISS right now?",
  "How fast is the ISS moving?",
  "What altitude is the ISS at?",
  "Who is on the ISS?",
  "What's the latest space news?",
]

export default function Chatbot() {
  const [open, setOpen] = useState(false)
  const [minimized, setMinimized] = useState(false)
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const { chatHistory, addChatMessage, clearChat, issData, newsArticles } = useData()
  const bottomRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [chatHistory, isTyping])

  useEffect(() => {
    if (open && !minimized) inputRef.current?.focus()
  }, [open, minimized])

  const sendMessage = async (text = input.trim()) => {
    if (!text || isTyping) return
    setInput('')
    const userMsg = { role: 'user', content: text, timestamp: Date.now() }
    addChatMessage(userMsg)
    setIsTyping(true)

    try {
      const reply = await askChatbot(text, issData, newsArticles)
      addChatMessage({ role: 'assistant', content: reply, timestamp: Date.now() })
    } catch {
      toast.error('AI response failed')
      addChatMessage({ role: 'assistant', content: 'Sorry, I encountered an error. Please try again.', timestamp: Date.now() })
    } finally {
      setIsTyping(false)
    }
  }

  const handleKey = e => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage() }
  }

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setOpen(o => !o)}
        aria-label="Toggle chatbot"
        className={`fixed bottom-20 md:bottom-6 right-6 z-50 w-14 h-14 rounded-2xl
                    bg-gradient-to-br from-sky-500 to-indigo-600 text-white
                    flex items-center justify-center shadow-xl shadow-sky-500/30
                    hover:scale-110 active:scale-95 transition-all duration-200
                    ${open ? 'rotate-12' : 'animate-bounce-in'}`}
      >
        {open ? <X className="w-6 h-6" /> : <Bot className="w-6 h-6" />}
        {!open && chatHistory.length === 0 && (
          <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-400 border-2 border-[var(--bg-primary)] animate-pulse" />
        )}
      </button>

      {/* Chat window */}
      {open && (
        <div
          className={`fixed bottom-36 md:bottom-24 right-6 z-50 w-80 sm:w-96
                      glass-strong rounded-2xl border border-white/10 shadow-2xl shadow-black/50
                      flex flex-col animate-slide-up overflow-hidden
                      transition-all duration-300 ${minimized ? 'h-14' : 'h-[520px]'}`}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 flex-shrink-0">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-sky-400 to-indigo-500 flex items-center justify-center text-sm">
                🤖
              </div>
              <div>
                <p className="text-sm font-semibold text-[var(--text-primary)]">ISS AI Assistant</p>
                <p className="text-[10px] text-emerald-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse inline-block" />
                  Mistral-7B · ISS & News only
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => { clearChat(); toast.success('Chat cleared') }}
                className="p-1.5 rounded-lg hover:bg-rose-400/20 text-[var(--text-secondary)] hover:text-rose-400 transition-colors"
                title="Clear chat"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setMinimized(m => !m)}
                className="p-1.5 rounded-lg hover:bg-white/10 text-[var(--text-secondary)] transition-colors"
              >
                {minimized ? <Maximize2 className="w-3.5 h-3.5" /> : <Minimize2 className="w-3.5 h-3.5" />}
              </button>
              <button
                onClick={() => setOpen(false)}
                className="p-1.5 rounded-lg hover:bg-white/10 text-[var(--text-secondary)] transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {!minimized && (
            <>
              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin">
                {chatHistory.length === 0 && (
                  <div className="text-center py-6">
                    <div className="text-4xl mb-3">🛸</div>
                    <p className="text-sm font-medium text-[var(--text-primary)]">ISS AI Assistant</p>
                    <p className="text-xs text-[var(--text-secondary)] mt-1 mb-4">
                      Ask me about the ISS or space news
                    </p>
                    <div className="space-y-2">
                      {SUGGESTIONS.map((s, i) => (
                        <button
                          key={i}
                          onClick={() => sendMessage(s)}
                          className="w-full text-left text-xs px-3 py-2 rounded-xl glass border border-white/10
                                     hover:border-sky-400/30 hover:text-sky-400 transition-all text-[var(--text-secondary)]"
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                {chatHistory.map((msg, i) => <Message key={i} msg={msg} />)}
                {isTyping && <TypingIndicator />}
                <div ref={bottomRef} />
              </div>

              {/* Input */}
              <div className="p-3 border-t border-white/10 flex-shrink-0">
                <div className="flex gap-2">
                  <input
                    ref={inputRef}
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    onKeyDown={handleKey}
                    disabled={isTyping}
                    placeholder="Ask about ISS or space news…"
                    className="flex-1 glass border border-white/10 rounded-xl px-3 py-2.5 text-sm
                               text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]
                               bg-transparent outline-none focus:border-sky-400/40 transition-colors
                               disabled:opacity-50"
                  />
                  <button
                    onClick={() => sendMessage()}
                    disabled={!input.trim() || isTyping}
                    className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-indigo-500
                               flex items-center justify-center text-white
                               hover:opacity-90 active:scale-95 transition-all
                               disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0"
                  >
                    {isTyping ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </>
  )
}
