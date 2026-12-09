import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Users, CircleCheck, Clock, Star, Search, Plus, Download, ArrowUpDown } from 'lucide-react'
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts'
import { Avatar, PageHead, Stat } from '../components/ui'
import { monthNow, fmt } from '../services/format'

const mean = list => list.length ? +(list.reduce((s, r) => s + Number(r.overall_score), 0) / list.length).toFixed(2) : 0
function build(employees, reviews) {
  const now = monthNow() + '-01'
  return employees.map(e => {
    const own = reviews.filter(r => r.employee_id === e.id), last = own.at(-1)
    return { ...e, last, score: Number(last?.overall_score || 0), status: own.some(r => r.review_month === now) ? 'Reviewed' : 'Pending' }
  })
}
const Chart = ({ title, data }) => <div className="card"><h2 className="mb-3 text-sm font-semibold">{title}</h2>
  <ResponsiveContainer height={220}><BarChart data={data}><CartesianGrid stroke="#f1f5f9" vertical={false} /><XAxis dataKey="name" fontSize={11} tickLine={false} /><YAxis domain={[0, 5]} width={24} fontSize={11} axisLine={false} tickLine={false} /><Tooltip /><Bar dataKey="score" name="Average score" fill="#2855c5" maxBarSize={36} radius={[3, 3, 0, 0]} /></BarChart></ResponsiveContainer></div>
const byDept = rows => [...new Set(rows.map(r => r.department))].map(name => {
  const team = rows.filter(r => r.department === name)
  return { name, people: team.length, pending: team.filter(r => r.status === 'Pending').length, score: mean(team.flatMap(r => r.last ? [r.last] : [])) }
})

export default function Manager({ employees, reviews }) {
  const rows = build(employees, reviews), done = rows.filter(r => r.status === 'Reviewed').length
  const trend = [...new Set(reviews.map(r => r.review_month))].slice(-6).map(m => ({ name: fmt(m), score: mean(reviews.filter(r => r.review_month === m)) }))
  const recent = [...reviews].sort((a, b) => b.updated_at.localeCompare(a.updated_at)).slice(0, 5)
  const d = new Date(), due = new Date(d.getFullYear(), d.getMonth() + 1, 0)
  return <>
    <PageHead title="Welcome back, Demo Manager" sub={`${rows.length - done} reviews due by ${due.toLocaleDateString('en', { day: 'numeric', month: 'long' })}`}>
      <Link className="btn" to="/manager/reviews"><Plus size={16} />New review</Link></PageHead>
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      <Stat label="Total employees" value={rows.length} icon={Users} />
      <Stat label="Completed reviews" value={done} icon={CircleCheck} />
      <Stat label="Pending reviews" value={rows.length - done} icon={Clock} />
      <Stat label="Avg. latest score" value={mean(rows.flatMap(r => r.last ? [r.last] : []))} icon={Star} />
    </div>
    <div className="grid gap-4 lg:grid-cols-2"><Chart title="Team score by month" data={trend} />
      <div className="card"><h2 className="mb-2 text-sm font-semibold">Recent reviews</h2>{!recent.length && <p className="text-sm text-slate-500">No reviews yet.</p>}
        {recent.map(r => { const e = employees.find(x => x.id === r.employee_id); return <Link key={r.id} to={`/manager/reviews?employee=${r.employee_id}`} className="flex items-center gap-3 border-t border-slate-100 py-2 text-sm hover:bg-slate-50">
          <Avatar name={e?.name} /><span className="flex-1">{e?.name}<span className="block text-xs text-slate-500">{fmt(r.review_month)}</span></span><b>{r.overall_score}</b></Link> })}</div></div>
  </>
}

export function Employees({ employees, reviews }) {
  const [q, setQ] = useState(''), [dept, setDept] = useState(''), [status, setStatus] = useState(''), [sort, setSort] = useState(['name', 1]), [page, setPage] = useState(0)
  const rows = build(employees, reviews)
  const shown = rows.filter(r => `${r.name} ${r.employee_id} ${r.email}`.toLowerCase().includes(q.toLowerCase()) && (!dept || r.department === dept) && (!status || r.status === status))
    .sort((a, b) => (a[sort[0]] > b[sort[0]] ? 1 : a[sort[0]] < b[sort[0]] ? -1 : 0) * sort[1])
  const pages = Math.max(1, Math.ceil(shown.length / 8)), p = Math.min(page, pages - 1)
  const filter = set => e => { set(e.target.value); setPage(0) }
  const head = (label, key) => <th className="px-4 py-2.5 font-medium" aria-sort={sort[0] === key ? (sort[1] > 0 ? 'ascending' : 'descending') : undefined}>
    <button className="flex cursor-pointer items-center gap-1" onClick={() => setSort([key, sort[0] === key ? -sort[1] : 1])}>{label}<ArrowUpDown size={12} /></button></th>
  return <>
    <PageHead title="Employees" sub={`${shown.length} of ${rows.length} people`} />
    <div className="card !p-0">
      <div className="grid gap-2 p-3 sm:grid-cols-3">
        <label className="relative"><Search size={15} className="absolute top-3 left-3 text-slate-400" /><input aria-label="Search" className="input !pl-9" placeholder="Search name, ID or email" value={q} onChange={filter(setQ)} /></label>
        <select aria-label="Department" className="input" value={dept} onChange={filter(setDept)}><option value="">All departments</option>{byDept(rows).map(d => <option key={d.name}>{d.name}</option>)}</select>
        <select aria-label="Status" className="input" value={status} onChange={filter(setStatus)}><option value="">All statuses</option><option>Reviewed</option><option>Pending</option></select>
      </div>
      <div className="overflow-x-auto"><table className="w-full text-left text-sm whitespace-nowrap">
        <thead className="border-y border-slate-200 bg-slate-50 text-xs text-slate-500"><tr>{head('Employee', 'name')}{head('Department', 'department')}{head('Score', 'score')}{head('Status', 'status')}<th className="px-4">Last review</th><th /></tr></thead>
        <tbody>{shown.slice(p * 8, p * 8 + 8).map(r => <tr key={r.id} className="border-b border-slate-100 hover:bg-slate-50">
          <td className="px-4 py-2.5"><div className="flex items-center gap-3"><Avatar name={r.name} /><div><p className="font-medium text-slate-900">{r.name}</p><p className="text-xs text-slate-500">{r.employee_id} · {r.email}</p></div></div></td>
          <td className="px-4">{r.department}</td><td className="px-4 tabular-nums">{r.last?.overall_score ?? '—'}</td>
          <td className="px-4"><span className={`rounded px-2 py-0.5 text-xs font-medium ${r.status === 'Reviewed' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>{r.status}</span></td>
          <td className="px-4">{r.last ? fmt(r.last.review_month) : '—'}</td>
          <td className="px-4"><Link className="btn2 !py-1" to={`/manager/reviews?employee=${r.id}`}>Review</Link></td></tr>)}</tbody>
      </table>{!shown.length && <p className="p-8 text-center text-sm text-slate-500">No employees match. Clear the search or filters.</p>}</div>
      <div className="flex items-center justify-end gap-2 p-3 text-sm"><span className="mr-auto text-slate-500">Page {p + 1} of {pages}</span>
        <button className="btn2" disabled={!p} onClick={() => setPage(p - 1)}>Previous</button><button className="btn2" disabled={p >= pages - 1} onClick={() => setPage(p + 1)}>Next</button></div>
    </div></>
}

export function Reports({ employees, reviews }) {
  const data = byDept(build(employees, reviews))
  const csv = () => {
    const text = ['Department,Employees,Pending,Average score', ...data.map(d => [d.name, d.people, d.pending, d.score].join(','))].join('\n')
    const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(new Blob([text], { type: 'text/csv' })), download: 'department-report.csv' })
    a.click(); URL.revokeObjectURL(a.href)
  }
  return <>
    <PageHead title="Reports" sub="Latest scores and review status by department"><button className="btn2" onClick={csv}><Download size={16} />Download CSV</button></PageHead>
    <Chart title="Average score by department" data={data} />
    <div className="card overflow-x-auto"><table className="w-full text-left text-sm"><thead className="text-xs text-slate-500"><tr><th className="py-2">Department</th><th>Employees</th><th>Pending</th><th>Score</th></tr></thead>
      <tbody>{data.map(d => <tr key={d.name} className="border-t border-slate-100"><td className="py-2">{d.name}</td><td>{d.people}</td><td>{d.pending}</td><td>{d.score}</td></tr>)}</tbody></table></div>
  </>
}
