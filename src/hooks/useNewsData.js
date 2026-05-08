import { useState, useCallback } from 'react'
import { useData } from '../context/DataContext'
import { fetchSpaceNews } from '../api/newsApi'
import { clearCache } from '../utils/cache'
import toast from 'react-hot-toast'

export function useNewsData() {
  const { newsArticles, setNewsArticles } = useData()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [isDemo, setIsDemo] = useState(false)
  const [fromCache, setFromCache] = useState(false)
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState('date') // 'date' | 'source'

  const load = useCallback(async (forceRefresh = false) => {
    setLoading(true)
    setError(null)
    if (forceRefresh) clearCache('news-articles')
    try {
      const result = await fetchSpaceNews()
      setNewsArticles(result.articles)
      setIsDemo(result.isDemo || false)
      setFromCache(result.fromCache || false)
      if (forceRefresh) toast.success('News refreshed')
      if (result.isDemo) toast('Showing demo news — add VITE_NEWS_API_KEY to .env', { icon: '🛸' })
    } catch (err) {
      setError(err.message || 'Failed to fetch news')
      toast.error('News fetch failed')
    } finally {
      setLoading(false)
    }
  }, [setNewsArticles])

  const refresh = useCallback(() => load(true), [load])

  const filtered = newsArticles
    .filter(a =>
      !search ||
      a.title?.toLowerCase().includes(search.toLowerCase()) ||
      a.source?.name?.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'date') return new Date(b.publishedAt) - new Date(a.publishedAt)
      return (a.source?.name || '').localeCompare(b.source?.name || '')
    })

  return { articles: filtered, loading, error, isDemo, fromCache, search, setSearch, sortBy, setSortBy, load, refresh }
}
