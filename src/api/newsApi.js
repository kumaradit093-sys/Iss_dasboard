import axios from 'axios'
import { setCache, getCache } from '../utils/cache'

const CACHE_KEY = 'news-articles'
const CACHE_TTL = 15 * 60 * 1000 // 15 minutes

// Uses NewsAPI — set VITE_NEWS_API_KEY in .env
// Falls back to GNews API if NewsAPI key not available
export async function fetchSpaceNews(query = 'space ISS NASA', pageSize = 10) {
  const cached = getCache(CACHE_KEY)
  if (cached) return { articles: cached, fromCache: true }

  const apiKey = import.meta.env.VITE_NEWS_API_KEY
  const gnewsKey = import.meta.env.VITE_GNEWS_API_KEY

  if (apiKey) {
    const { data } = await axios.get('https://newsapi.org/v2/everything', {
      params: {
        q: query,
        pageSize,
        sortBy: 'publishedAt',
        language: 'en',
        apiKey,
      },
    })
    const articles = data.articles.filter(a => a.title !== '[Removed]')
    setCache(CACHE_KEY, articles, CACHE_TTL)
    return { articles, fromCache: false }
  }

  if (gnewsKey) {
    const { data } = await axios.get('https://gnews.io/api/v4/search', {
      params: {
        q: query,
        max: pageSize,
        lang: 'en',
        token: gnewsKey,
      },
    })
    const articles = data.articles.map(a => ({
      title: a.title,
      description: a.description,
      url: a.url,
      urlToImage: a.image,
      publishedAt: a.publishedAt,
      source: { name: a.source.name },
      author: a.source.name,
    }))
    setCache(CACHE_KEY, articles, CACHE_TTL)
    return { articles, fromCache: false }
  }

  // Demo fallback data when no API key is provided
  const demo = getDemoArticles()
  return { articles: demo, fromCache: false, isDemo: true }
}

function getDemoArticles() {
  return Array.from({ length: 10 }, (_, i) => ({
    title: [
      'NASA Astronauts Complete Spacewalk on ISS',
      'SpaceX Dragon Docks with International Space Station',
      'Hubble Telescope Captures Stunning New Galaxy Images',
      'ESA Plans New Mission to Explore Jupiter\'s Moons',
      'ISS Crew Conducts Groundbreaking Microgravity Experiments',
      'Artemis Program Advances Toward Lunar Return',
      'James Webb Space Telescope Reveals Early Universe',
      'China\'s Tiangong Station Reaches Full Operational Status',
      'Private Astronaut Mission Splashes Down Successfully',
      'New Solar Flare Activity Monitored by Space Agencies',
    ][i],
    description: 'This is a demo article. Add your VITE_NEWS_API_KEY or VITE_GNEWS_API_KEY to .env to load real space news.',
    url: 'https://nasa.gov',
    urlToImage: `https://picsum.photos/seed/space${i}/600/400`,
    publishedAt: new Date(Date.now() - i * 3600000).toISOString(),
    source: { name: ['NASA', 'SpaceX', 'ESA', 'Reuters', 'BBC Science'][i % 5] },
    author: ['NASA Team', 'SpaceX PR', 'ESA Comms', 'Science Desk', 'Tech Reporter'][i % 5],
  }))
}
