import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine, Area, AreaChart, Legend
} from 'recharts'
import { Activity } from 'lucide-react'
import { ChartSkeleton } from './LoadingSkeleton'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="glass rounded-xl px-4 py-3 border border-sky-400/20 text-sm">
      <p className="text-[var(--text-secondary)] text-xs mb-1">{label}</p>
      <p className="text-sky-400 font-bold font-mono">
        {payload[0]?.value?.toFixed(0)} <span className="text-xs font-normal text-[var(--text-secondary)]">km/h</span>
      </p>
      {payload[1] && (
        <p className="text-indigo-400 font-medium text-xs mt-0.5">
          Alt: {payload[1]?.value?.toFixed(1)} km
        </p>
      )}
    </div>
  )
}

export default function SpeedChart({ issHistory }) {
  if (!issHistory || issHistory.length < 2) return <ChartSkeleton />

  const data = issHistory.map((p, i) => ({
    name: `T-${issHistory.length - 1 - i}`,
    speed: parseFloat((p.velocity || p.speed || 0).toFixed(1)),
    altitude: parseFloat((p.altitude || 0).toFixed(1)),
  }))

  const avgSpeed = data.reduce((s, d) => s + d.speed, 0) / data.length

  return (
    <div className="glass rounded-2xl p-5 border border-white/10">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-sky-400/10 flex items-center justify-center">
            <Activity className="w-5 h-5 text-sky-400" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-[var(--text-primary)]">Speed & Altitude</h3>
            <p className="text-xs text-[var(--text-secondary)]">Last {data.length} readings</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs text-[var(--text-secondary)]">Avg Speed</p>
          <p className="text-base font-bold text-sky-400 font-mono">{avgSpeed.toFixed(0)} km/h</p>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={data} margin={{ top: 5, right: 5, bottom: 0, left: 0 }}>
          <defs>
            <linearGradient id="speedGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#38bdf8" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="altGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#818cf8" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#818cf8" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
          <XAxis
            dataKey="name"
            tick={{ fill: '#64748b', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            yAxisId="speed"
            tick={{ fill: '#64748b', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            domain={['auto', 'auto']}
            tickFormatter={v => `${(v/1000).toFixed(0)}k`}
          />
          <YAxis
            yAxisId="alt"
            orientation="right"
            tick={{ fill: '#64748b', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            domain={['auto', 'auto']}
            tickFormatter={v => `${v}km`}
          />
          <Tooltip content={<CustomTooltip />} />
          <ReferenceLine
            yAxisId="speed"
            y={avgSpeed}
            stroke="#38bdf8"
            strokeDasharray="4 4"
            strokeOpacity={0.4}
          />
          <Area
            yAxisId="speed"
            type="monotone"
            dataKey="speed"
            stroke="#38bdf8"
            strokeWidth={2}
            fill="url(#speedGrad)"
            dot={{ fill: '#38bdf8', r: 3, strokeWidth: 0 }}
            activeDot={{ r: 5, fill: '#38bdf8', stroke: '#0a0e1a', strokeWidth: 2 }}
            animationDuration={800}
          />
          <Area
            yAxisId="alt"
            type="monotone"
            dataKey="altitude"
            stroke="#818cf8"
            strokeWidth={2}
            fill="url(#altGrad)"
            dot={{ fill: '#818cf8', r: 3, strokeWidth: 0 }}
            activeDot={{ r: 5, fill: '#818cf8', stroke: '#0a0e1a', strokeWidth: 2 }}
            animationDuration={800}
          />
          <Legend
            wrapperStyle={{ fontSize: '12px', color: '#64748b', paddingTop: '8px' }}
            formatter={(val) => val === 'speed' ? 'Speed (km/h)' : 'Altitude (km)'}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
