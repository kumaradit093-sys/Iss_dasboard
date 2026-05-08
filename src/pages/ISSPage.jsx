import { useISSData } from '../hooks/useISSData'
import ISSMap from '../components/ISSMap'
import ISSStats from '../components/ISSStats'
import SpeedChart from '../components/SpeedChart'
import { Satellite } from 'lucide-react'

export default function ISSPage() {
  const { issData, issHistory, astronauts, manualRefresh } = useISSData()
  return (
    <div className="space-y-6 animate-slide-up">
      <div>
        <div className="flex items-center gap-3 mb-1">
          <Satellite className="w-6 h-6 text-sky-400" />
          <h1 className="text-2xl font-bold gradient-text">ISS Tracker</h1>
        </div>
        <p className="text-sm text-[var(--text-secondary)]">
          Real-time tracking · Auto-refreshes every 15 seconds · {issHistory.length} positions recorded
        </p>
      </div>
      <ISSStats issData={issData} astronauts={astronauts} manualRefresh={manualRefresh} />
      <ISSMap issData={issData} issHistory={issHistory} />
      <SpeedChart issHistory={issHistory} />
    </div>
  )
}
