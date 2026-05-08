import { Sun, Moon } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle theme"
      className="relative w-10 h-10 rounded-xl glass flex items-center justify-center
                 hover:bg-white/10 transition-all duration-200 hover:scale-110 active:scale-95
                 border border-white/10"
    >
      <div className={`transition-all duration-300 ${theme === 'dark' ? 'opacity-100 rotate-0' : 'opacity-0 rotate-90 absolute'}`}>
        <Moon className="w-4 h-4 text-indigo-400" />
      </div>
      <div className={`transition-all duration-300 ${theme === 'light' ? 'opacity-100 rotate-0' : 'opacity-0 -rotate-90 absolute'}`}>
        <Sun className="w-4 h-4 text-amber-400" />
      </div>
    </button>
  )
}
