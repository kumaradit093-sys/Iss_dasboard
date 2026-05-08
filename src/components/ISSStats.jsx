import { RefreshCw, MapPin, Gauge, ArrowUp, Eye, Users } from 'lucide-react'
import { StatSkeleton } from './LoadingSkeleton'

function StatCard({ icon: Icon, label, value, unit, color = 'sky', accent = false }) {
  const colors = {
    sky:    { bg: 'bg-sky-400/10',    icon: 'text-sky-400',    border: 'border-sky-400/20'    },
    indigo: { bg: 'bg-indigo-400/10', icon: 'text-indigo-400', border: 'border-indigo-400/20' },
    emerald:{ bg: 'bg-emerald-400/10',icon: 'text-emerald-400',border: 'border-emerald-400/20'},
    amber:  { bg: 'bg-amber-400/10',  icon: 'text-amber-400',  border: 'border-amber-400/20'  },
    rose:   { bg: 'bg-rose-400/10',   icon: 'text-rose-400',   border: 'border-rose-400/20'   },
  }
  const c = colors[color] || colors.sky

  return (
    <div className={`glass rounded-2xl p-5 flex items-center gap-4 border hover:scale-[1.02] transition-transform duration-200
      ${accent ? 'glow-accent' : ''} ${c.border}`}>
      <div className={`w-12 h-12 rounded-xl ${c.bg} flex items-center justify-center flex-shrink-0`}>
        <Icon className={`w-6 h-6 ${c.icon}`} />
      </div>
      <div className="min-w-0">
        <p className="text-xs text-[var(--text-secondary)] font-medium uppercase tracking-wide">{label}</p>
        <p className="text-xl font-bold text-[var(--text-primary)] truncate mt-0.5 font-mono">
          {value}
          {unit && <span className="text-sm font-normal text-[var(--text-secondary)] ml-1">{unit}</span>}
        </p>
      </div>
    </div>
  )
}

export default function ISSStats({ issData, astronauts, manualRefresh, loading }) {
  if (loading && !issData) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, i) => <StatSkeleton key={i} />)}
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard
          icon={MapPin} label="Location" color="sky" accent
          value={issData?.location || '—'}
        />
        <StatCard
          icon={Gauge} label="Speed" color="indigo"
          value={issData?.velocity ? issData.velocity.toFixed(0) : '—'}
          unit="km/h"
        />
        <StatCard
          icon={ArrowUp} label="Altitude" color="emerald"
          value={issData?.altitude ? issData.altitude.toFixed(1) : '—'}
          unit="km"
        />
        <StatCard
          icon={MapPin} label="Latitude" color="amber"
          value={issData?.latitude ? `${issData.latitude.toFixed(4)}°` : '—'}
        />
        <StatCard
          icon={MapPin} label="Longitude" color="amber"
          value={issData?.longitude ? `${issData.longitude.toFixed(4)}°` : '—'}
        />
        <StatCard
          icon={Eye} label="Visibility" color="rose"
          value={issData?.visibility || '—'}
        />
      </div>

      {/* Astronauts panel + refresh */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Astronauts */}
        <div className="glass rounded-2xl p-5 border border-white/10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-xl bg-indigo-400/10 flex items-center justify-center">
              <Users className="w-5 h-5 text-indigo-400" />
            </div>
            <div>
              <p className="text-xs text-[var(--text-secondary)] uppercase tracking-wide font-medium">In Space Now</p>
              <p className="text-2xl font-bold text-[var(--text-primary)] font-mono leading-none">
                {astronauts?.number ?? '—'}
                <span className="text-sm font-normal text-[var(--text-secondary)] ml-1">astronauts</span>
              </p>
            </div>
          </div>
          <div className="space-y-1.5 max-h-40 overflow-y-auto scrollbar-thin">
            {astronauts?.people?.map((p, i) => (
              <div key={i} className="flex items-center gap-2 text-sm">
                <span className="w-5 h-5 rounded-full bg-gradient-to-br from-sky-400 to-indigo-500 flex items-center justify-center text-[10px] text-white font-bold flex-shrink-0">
                  {p.name[0]}
                </span>
                <span className="text-[var(--text-primary)] truncate">{p.name}</span>
                <span className="ml-auto text-[10px] text-[var(--text-secondary)] bg-white/5 px-2 py-0.5 rounded-full flex-shrink-0">
                  {p.craft}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Last updated + refresh */}
        <div className="glass rounded-2xl p-5 border border-white/10 flex flex-col justify-between">
          <div>
            <p className="text-xs text-[var(--text-secondary)] uppercase tracking-wide font-medium mb-2">Last Update</p>
            <p className="text-lg font-bold text-[var(--text-primary)] font-mono">
              {issData?.fetchedAt ? new Date(issData.fetchedAt).toLocaleTimeString() : '—'}
            </p>
            <p className="text-xs text-[var(--text-secondary)] mt-1">Auto-refreshes every 15 seconds</p>
          </div>
          <button
            onClick={manualRefresh}
            className="mt-4 flex items-center justify-center gap-2 w-full py-3 rounded-xl
                       bg-gradient-to-r from-sky-500 to-indigo-500 text-white text-sm font-semibold
                       hover:opacity-90 active:scale-95 transition-all duration-200 shadow-lg
                       hover:shadow-sky-500/30"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            Refresh Now
          </button>
        </div>
      </div>
    </div>
  )
}
