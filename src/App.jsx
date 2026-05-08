import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Chatbot from './components/Chatbot'
import Dashboard from './pages/Dashboard'
import ISSPage from './pages/ISSPage'
import NewsPage from './pages/NewsPage'
import ChatPage from './pages/ChatPage'

export default function App() {
  const location = useLocation()

  return (
    <div className="min-h-screen pb-20 md:pb-0 bg-[var(--bg-primary)]">
      {/* Dynamic background styling */}
      <div className="fixed inset-0 z-[-1] star-bg opacity-40 mix-blend-screen pointer-events-none" />
      <div className="fixed top-0 left-1/4 w-96 h-96 bg-sky-500/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-0 right-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-[120px] pointer-events-none" />

      <Navbar />

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 pt-24 pb-8 min-h-[calc(100vh-4rem)]">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/iss" element={<ISSPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/chat" element={<ChatPage />} />
        </Routes>
      </main>

      <Chatbot />
    </div>
  )
}
