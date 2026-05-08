import { createContext, useContext, useState, useCallback } from 'react'

const DataContext = createContext()

export function DataProvider({ children }) {
  const [issData, setIssData] = useState(null)
  const [issHistory, setIssHistory] = useState([])
  const [astronauts, setAstronauts] = useState([])
  const [newsArticles, setNewsArticles] = useState([])
  const [chatHistory, setChatHistory] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('iss-chat-history') || '[]')
    } catch { return [] }
  })

  const addIssPosition = useCallback((pos) => {
    setIssData(pos)
    setIssHistory(prev => {
      const updated = [...prev, pos].slice(-15)
      return updated
    })
  }, [])

  const addChatMessage = useCallback((msg) => {
    setChatHistory(prev => {
      const updated = [...prev, msg].slice(-30)
      localStorage.setItem('iss-chat-history', JSON.stringify(updated))
      return updated
    })
  }, [])

  const clearChat = useCallback(() => {
    setChatHistory([])
    localStorage.removeItem('iss-chat-history')
  }, [])

  return (
    <DataContext.Provider value={{
      issData, setIssData, addIssPosition,
      issHistory, setIssHistory,
      astronauts, setAstronauts,
      newsArticles, setNewsArticles,
      chatHistory, addChatMessage, clearChat,
    }}>
      {children}
    </DataContext.Provider>
  )
}

export const useData = () => useContext(DataContext)
