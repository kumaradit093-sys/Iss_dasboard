import { ExternalLink, Calendar, User, Building2 } from 'lucide-react'

export default function NewsCard({ article, index }) {
  const { title, description, url, urlToImage, publishedAt, source, author } = article
  const dateStr = publishedAt ? new Date(publishedAt).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric'
  }) : ''

  return (
    <div
      className="glass rounded-2xl overflow-hidden border border-white/10 hover:border-sky-400/30
                 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-sky-400/10
                 animate-slide-up flex flex-col group"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      {/* Image */}
      <div className="relative h-44 overflow-hidden flex-shrink-0 bg-gradient-to-br from-sky-900/40 to-indigo-900/40">
        {urlToImage ? (
          <img
            src={urlToImage}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={e => { e.target.style.display = 'none' }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-4xl">🛸</div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        {source?.name && (
          <div className="absolute bottom-3 left-3">
            <span className="text-[10px] font-semibold bg-sky-500/80 text-white px-2 py-1 rounded-full backdrop-blur-sm">
              {source.name}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="text-sm font-semibold text-[var(--text-primary)] line-clamp-2 leading-snug mb-2 group-hover:text-sky-400 transition-colors">
          {title}
        </h3>

        {description && (
          <p className="text-xs text-[var(--text-secondary)] line-clamp-2 leading-relaxed mb-3 flex-1">
            {description}
          </p>
        )}

        {/* Meta */}
        <div className="flex flex-wrap gap-x-3 gap-y-1 text-[10px] text-[var(--text-secondary)] mb-3">
          {author && (
            <span className="flex items-center gap-1">
              <User className="w-3 h-3" />
              <span className="truncate max-w-[100px]">{author}</span>
            </span>
          )}
          {dateStr && (
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {dateStr}
            </span>
          )}
        </div>

        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl
                     bg-gradient-to-r from-sky-500/20 to-indigo-500/20
                     border border-sky-400/20 text-sky-400 text-xs font-semibold
                     hover:from-sky-500/30 hover:to-indigo-500/30 hover:border-sky-400/40
                     transition-all duration-200 active:scale-95"
        >
          Read More <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </div>
  )
}
