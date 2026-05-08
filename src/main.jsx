import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import App from './App.jsx'
import { ThemeProvider } from './context/ThemeContext.jsx'
import { DataProvider } from './context/DataContext.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <DataProvider>
          <App />
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: 'rgba(15,20,40,0.95)',
                color: '#e2e8f0',
                border: '1px solid rgba(99,179,237,0.2)',
                backdropFilter: 'blur(20px)',
                fontFamily: 'Inter, sans-serif',
                fontSize: '14px',
              },
              success: { iconTheme: { primary: '#38bdf8', secondary: '#0a0e1a' } },
              error: { iconTheme: { primary: '#f87171', secondary: '#0a0e1a' } },
            }}
          />
        </DataProvider>
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>
)
