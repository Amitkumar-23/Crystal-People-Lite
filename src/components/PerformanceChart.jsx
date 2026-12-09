import { ResponsiveContainer, LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid, ReferenceLine } from 'recharts'
import { fmt, DIMS } from '../services/format'
const colors = ['#4f46e5', '#8b5cf6', '#0ea5e9']
export default function PerformanceChart({ reviews }) {
  const data = reviews.map((r, i) => ({ ...r, month: fmt(r.review_month), overall: Number(r.overall_score),
    change: +(r.overall_score - (reviews[i - 1] ?? r).overall_score).toFixed(2) }))
  const box = (title, chart) => <div className="card"><h2 className="mb-2 font-semibold">{title}</h2><ResponsiveContainer height={230}>{chart}</ResponsiveContainer></div>
  const axes = domain => <><CartesianGrid stroke="#eef0f6" vertical={false} /><XAxis dataKey="month" fontSize={11} axisLine={false} tickLine={false} /><YAxis domain={domain} width={30} fontSize={11} axisLine={false} tickLine={false} /><Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0' }} /></>
  return <div className="grid gap-5 lg:grid-cols-2 [&>*:first-child]:lg:col-span-2">
    {box('Overall score by month', <LineChart data={data}>{axes([1, 5])}<Line dataKey="overall" stroke={colors[0]} strokeWidth={3} dot={{ r: 5, fill: '#fff', strokeWidth: 3 }} /></LineChart>)}
    {box('Category comparison', <BarChart data={data}>{axes([0, 5])}<Legend />{DIMS.map(([k, l], i) => <Bar key={k} dataKey={k} name={l} fill={colors[i]} radius={[6, 6, 0, 0]} />)}</BarChart>)}
    {box('Change from previous review', <BarChart data={data}>{axes(['auto', 'auto'])}<ReferenceLine y={0} stroke="#94a3b8" /><Bar dataKey="change" fill={colors[1]} /></BarChart>)}
  </div>
}
