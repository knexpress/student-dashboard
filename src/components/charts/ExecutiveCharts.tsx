import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  PolarAngleAxis,
  RadialBar,
  RadialBarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

const gpaTrend = [
  { label: 'Jan', gpa: 3.12 },
  { label: 'Feb', gpa: 3.18 },
  { label: 'Mar', gpa: 3.24 },
  { label: 'Apr', gpa: 3.21 },
  { label: 'May', gpa: 3.35 },
  { label: 'Jun', gpa: 3.42 },
]

const institutions = [
  { name: 'STEM', value: 38 },
  { name: 'Healthcare', value: 27 },
  { name: 'Arts', value: 18 },
  { name: 'Policy', value: 17 },
]

const heatmap = Array.from({ length: 6 }).map((_, row) =>
  Array.from({ length: 10 }).map((__, col) => ({
    x: col,
    y: row,
    v: Math.max(0.2, Math.min(1, 0.55 + Math.sin(col * 0.6 + row) * 0.18)),
  })),
)

function HeatCell({ value }: { value: number }) {
  return (
    <div
      className="h-6 rounded-md transition-transform duration-300 hover:scale-105"
      style={{
        background: `linear-gradient(135deg, rgba(79,140,255,${
          value * 0.45
        }), rgba(0,210,255,${value * 0.35}))`,
        boxShadow:
          value > 0.7
            ? '0 0 18px rgba(0,210,255,.45)'
            : '0 10px 35px rgba(15,23,42,.45)',
      }}
    />
  )
}

function HeatmapGrid() {
  return (
    <div className="grid grid-cols-10 gap-1 p-2">
      {heatmap.flat().map((cell, idx) => (
        <HeatCell key={`${cell.x}-${cell.y}-${idx}`} value={cell.v} />
      ))}
    </div>
  )
}

const tooltipStyle = {
  backgroundColor: 'rgba(18,26,47,.92)',
  border: '1px solid rgba(148,163,184,.18)',
  borderRadius: 12,
  color: '#F8FAFC',
  fontSize: 12,
}

export function GpaSparkline() {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={gpaTrend}>
          <defs>
            <linearGradient id="gpaFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4F8CFF" stopOpacity={0.45} />
              <stop offset="100%" stopColor="#00D2FF" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="rgba(148,163,184,.12)" vertical={false} />
          <XAxis
            dataKey="label"
            stroke="#94A3B8"
            tickLine={false}
            axisLine={false}
            fontSize={11}
          />
          <YAxis
            domain={[2.8, 3.6]}
            stroke="#94A3B8"
            tickLine={false}
            axisLine={false}
            fontSize={11}
          />
          <Tooltip contentStyle={tooltipStyle} />
          <Area
            type="monotone"
            dataKey="gpa"
            stroke="#4F8CFF"
            strokeWidth={2.4}
            fill="url(#gpaFill)"
            isAnimationActive
            animationDuration={1400}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

export function InstitutionBars() {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={institutions}>
          <CartesianGrid stroke="rgba(148,163,184,.12)" vertical={false} />
          <XAxis
            dataKey="name"
            stroke="#94A3B8"
            tickLine={false}
            axisLine={false}
            fontSize={11}
          />
          <YAxis hide />
          <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'rgba(79,140,255,.06)' }} />
          <Bar dataKey="value" radius={[10, 10, 6, 6]} animationDuration={1200}>
            {institutions.map((_, i) => (
              <Cell
                key={i}
                fill={i === 0 ? '#4F8CFF' : i === 1 ? '#00D2FF' : '#18C37E'}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export function AcademicHealthDial({ value = 74 }: { value?: number }) {
  const data = [{ name: 'Health', value }]
  return (
    <div className="relative h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <RadialBarChart
          innerRadius="58%"
          outerRadius="115%"
          data={data}
          startAngle={220}
          endAngle={-40}
        >
          <PolarAngleAxis tick={false} domain={[0, 100]} type="number" />
          <defs>
            <linearGradient id="riskGrad" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4F8CFF" />
              <stop offset="100%" stopColor="#00D2FF" />
            </linearGradient>
          </defs>
          <RadialBar
            background={{ fill: 'rgba(148,163,184,.08)' }}
            dataKey="value"
            cornerRadius={12}
            animationDuration={1500}
          />
        </RadialBarChart>
      </ResponsiveContainer>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center pb-10">
        <p className="text-4xl font-semibold tracking-tight text-soft-white">{value}%</p>
        <p className="text-xs uppercase tracking-[0.18em] text-muted">Confidence</p>
      </div>
    </div>
  )
}

export function RiskHeatmap() {
  return <HeatmapGrid />
}
