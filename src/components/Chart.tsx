import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts'
import type { TryOutSession } from '../types'

interface Props {
  sessions: TryOutSession[]
}

function formatTanggal(iso: string) {
  const d = new Date(iso)
  return `${d.getDate()}/${d.getMonth() + 1}`
}

export default function Chart({ sessions }: Props) {
  if (sessions.length < 2) {
    return (
      <div className="flex items-center justify-center h-32 text-gray-400 text-sm">
        Butuh minimal 2 sesi try out untuk melihat grafik tren
      </div>
    )
  }

  const data = [...sessions]
    .reverse()
    .slice(-10)
    .map((s, i) => ({
      name: formatTanggal(s.tanggal),
      total: s.skor.total,
      twk: s.skor.twk,
      tiu: s.skor.tiu,
      tkp: s.skor.tkp,
    }))

  return (
    <ResponsiveContainer width="100%" height={200}>
      <LineChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis dataKey="name" tick={{ fontSize: 11 }} />
        <YAxis tick={{ fontSize: 11 }} />
        <Tooltip
          contentStyle={{ fontSize: 12, borderRadius: 8 }}
          formatter={(val: number, name: string) => [val, name.toUpperCase()]}
        />
        <Line
          type="monotone"
          dataKey="total"
          stroke="#3b82f6"
          strokeWidth={2}
          dot={{ r: 4 }}
          activeDot={{ r: 6 }}
          name="total"
        />
      </LineChart>
    </ResponsiveContainer>
  )
}
