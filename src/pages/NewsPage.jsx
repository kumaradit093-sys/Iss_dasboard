import NewsSection from '../components/NewsSection'
import { Newspaper } from 'lucide-react'

export default function NewsPage() {
  return (
    <div className="space-y-6 animate-slide-up">
      <div>
        <div className="flex items-center gap-3 mb-1">
          <Newspaper className="w-6 h-6 text-indigo-400" />
          <h1 className="text-2xl font-bold gradient-text">Space News</h1>
        </div>
        <p className="text-sm text-[var(--text-secondary)]">
          Latest news · Cached for 15 minutes · Search and filter in real-time
        </p>
      </div>
      <NewsSection />
    </div>
  )
}
