import { Bot } from 'lucide-react'

export default function ChatPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] animate-slide-up">
      <div className="glass rounded-3xl p-12 border border-white/10 text-center max-w-md">
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-sky-400 to-indigo-500 flex items-center justify-center mx-auto mb-6 animate-float shadow-xl shadow-sky-500/30">
          <Bot className="w-10 h-10 text-white" />
        </div>
        <h1 className="text-2xl font-bold gradient-text mb-3">AI Assistant</h1>
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
          The AI chatbot is available as a floating widget on every page.
          Click the <span className="text-sky-400 font-medium">🤖 button</span> in the bottom-right corner to start a conversation.
        </p>
        <div className="mt-6 space-y-2 text-left">
          <p className="text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wide">Capabilities</p>
          {['ISS live position & speed', 'Crew & astronaut info', 'Latest space news analysis', 'Altitude & orbital data'].map(c => (
            <div key={c} className="flex items-center gap-2 text-sm text-[var(--text-primary)]">
              <span className="text-sky-400">✓</span> {c}
            </div>
          ))}
          <div className="mt-2 flex items-center gap-2 text-sm text-[var(--text-secondary)]">
            <span className="text-rose-400">✕</span> Off-topic questions (restricted)
          </div>
        </div>
      </div>
    </div>
  )
}
