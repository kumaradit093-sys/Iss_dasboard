import { useISSData } from '../hooks/useISSData'
import ISSMap from '../components/ISSMap'
import ISSStats from '../components/ISSStats'
import SpeedChart from '../components/SpeedChart'
import NewsSection from '../components/NewsSection'
import { Satellite, Newspaper, Activity, Zap } from 'lucide-react'

function SectionHeader({ icon: Icon, title, subtitle, color = 'sky' }) {
  const colors = {
    sky: 'from-sky-400 to-indigo-500',
    indigo: 'from-indigo-400 to-purple-500',
    emerald: 'from-emerald-400 to-teal-500',
  }
  return (
    <div className="flex items-center gap-3 mb-6">
      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${colors[color]} flex items-center justify-center shadow-lg`}>
        <Icon className="w-5 h-5 text-white" />
      </div>
      <div>
        <h2 className="text-lg font-bold text-[var(--text-primary)]">{title}</h2>
        {subtitle && <p className="text-xs text-[var(--text-secondary)]">{subtitle}</p>}
      </div>
      <div className="flex-1 h-px bg-gradient-to-r from-white/10 to-transparent ml-4" />
    </div>
  )
}

export default function Dashboard() {
  const { issData, issHistory, astronauts, manualRefresh } = useISSData()

  return (
    <div className="space-y-10 animate-slide-up">
      {/* Hero stat strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'Speed', value: issData?.velocity?.toFixed(0) ?? '—', unit: 'km/h', icon: Zap, color: 'from-sky-400 to-blue-500' },
          { label: 'Altitude', value: issData?.altitude?.toFixed(1) ?? '—', unit: 'km', icon: Activity, color: 'from-indigo-400 to-purple-500' },
          { label: 'Crew', value: astronauts?.number ?? '—', unit: 'people', icon: Satellite, color: 'from-emerald-400 to-teal-500' },
          { label: 'Positions', value: issHistory.length, unit: '/ 15', icon: Newspaper, color: 'from-amber-400 to-orange-500' },
        ].map(({ label, value, unit, icon: Icon, color }) => (
          <div key={label} className="glass rounded-2xl p-4 border border-white/10 hover:scale-[1.02] transition-transform">
            <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${color} flex items-center justify-center mb-3`}>
              <Icon className="w-4 h-4 text-white" />
            </div>
            <p className="text-[10px] text-[var(--text-secondary)] uppercase tracking-widest font-medium">{label}</p>
            <p className="text-2xl font-bold text-[var(--text-primary)] font-mono mt-0.5">
              {value}
              <span className="text-xs text-[var(--text-secondary)] ml-1 font-normal">{unit}</span>
            </p>
          </div>
        ))}
      </div>

      {/* ISS Section */}
      <section>
        <SectionHeader icon={Satellite} title="ISS Live Tracker" subtitle="Polling every 15 seconds via Open Notify API" />
        <div className="space-y-4">
          <ISSStats issData={issData} astronauts={astronauts} manualRefresh={manualRefresh} />
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            <ISSMap issData={issData} issHistory={issHistory} />
            <SpeedChart issHistory={issHistory} />
          </div>
        </div>
      </section>

      {/* News Section */}
      <section>
        <SectionHeader icon={Newspaper} title="Space News Feed" subtitle="Latest space & ISS news" color="indigo" />
        <NewsSection />
      </section>
    </div>
  )
}
