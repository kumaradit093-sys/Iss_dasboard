import { useEffect } from 'react'
import { RefreshCw, Search, AlertTriangle, RotateCcw, ArrowUpDown, Clock } from 'lucide-react'
import { useNewsData } from '../hooks/useNewsData'
import NewsCard from './NewsCard'
import NewsPieChart from './NewsPieChart'
import { NewsSkeleton } from './LoadingSkeleton'

export default function NewsSection() {
  const {
    articles, loading, error, isDemo, fromCache,
    search, setSearch, sortBy, setSortBy,
    load, refresh
  } = useNewsData()

  useEffect(() => { load() }, [load])

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[var(--text-primary)]">Space News</h2>
          <p className="text-sm text-[var(--text-secondary)] mt-0.5">
            {fromCache ? '📦 From cache' : '🌐 Live data'}
            {isDemo && ' · Demo mode — add API key for real news'}
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {/* Sort */}
          <div className="flex items-center gap-1 glass rounded-xl px-3 py-2 border border-white/10">
            <ArrowUpDown className="w-3.5 h-3.5 text-[var(--text-secondary)]" />
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="text-xs bg-transparent text-[var(--text-primary)] outline-none cursor-pointer"
            >
              <option value="date">Sort: Date</option>
              <option value="source">Sort: Source</option>
            </select>
          </div>

          {/* Refresh */}
          <button
            onClick={refresh}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2 rounded-xl glass border border-white/10
                       text-sm text-[var(--text-primary)] hover:bg-white/10 transition-all duration-200
                       disabled:opacity-50 active:scale-95"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-secondary)]" />
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search articles by title or source…"
          className="w-full glass border border-white/10 rounded-xl pl-11 pr-4 py-3
                     text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]
                     bg-transparent outline-none focus:border-sky-400/40 transition-colors"
        />
        {search && (
          <button
            onClick={() => setSearch('')}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            ✕
          </button>
        )}
      </div>

      {/* Error */}
      {error && (
        <div className="glass rounded-2xl p-6 border border-rose-400/20 flex items-center gap-4">
          <AlertTriangle className="w-8 h-8 text-rose-400 flex-shrink-0" />
          <div className="flex-1">
            <p className="text-sm font-semibold text-[var(--text-primary)]">Failed to load news</p>
            <p className="text-xs text-[var(--text-secondary)] mt-0.5">{error}</p>
          </div>
          <button
            onClick={() => load(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-400/10 border border-rose-400/20
                       text-rose-400 text-sm font-medium hover:bg-rose-400/20 transition-all active:scale-95"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Retry
          </button>
        </div>
      )}

      {/* Charts row */}
      {articles.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <NewsPieChart articles={articles} />
          {/* Cache info card */}
          <div className="glass rounded-2xl p-5 border border-white/10 flex flex-col justify-center items-center gap-3">
            <Clock className="w-10 h-10 text-indigo-400" />
            <div className="text-center">
              <p className="text-sm font-semibold text-[var(--text-primary)]">Cache Status</p>
              <p className="text-xs text-[var(--text-secondary)] mt-1">
                {fromCache ? 'Serving cached data (15 min TTL)' : 'Fresh data loaded'}
              </p>
              <p className="text-2xl font-bold gradient-text font-mono mt-2">{articles.length}</p>
              <p className="text-xs text-[var(--text-secondary)]">articles loaded</p>
            </div>
          </div>
        </div>
      )}

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {loading
          ? Array.from({ length: 8 }).map((_, i) => <NewsSkeleton key={i} />)
          : articles.length > 0
            ? articles.map((article, i) => <NewsCard key={i} article={article} index={i} />)
            : !error && (
                <div className="col-span-full text-center py-16 text-[var(--text-secondary)]">
                  <p className="text-4xl mb-3">🔭</p>
                  <p className="text-sm">No articles match your search</p>
                </div>
              )
        }
      </div>
    </div>
  )
}
