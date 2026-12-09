import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Sparkles } from 'lucide-react'
import { api } from '../services/supabase'
import { monthNow, DIMS } from '../services/format'
import { PageHead } from '../components/ui'
import Timeline from '../components/Timeline'
const blank = { output_quality: 0, attendance: 0, teamwork: 0, comment: '' }
export default function Reviews({ employees, reviews, reload, toast }) {
  const [params, setParams] = useSearchParams(), id = params.get('employee') || ''
  const [month, setMonth] = useState(monthNow())
  const history = reviews.filter(r => r.employee_id === id)
  const existing = history.find(r => r.review_month === month + '-01')
  return <><PageHead title="Monthly review" sub="Score, comment and compare with earlier months" />
  <div className="grid gap-6 lg:grid-cols-2">
    <div className="card space-y-4 self-start">
      <h2 className="font-bold">Review details</h2>
      <select aria-label="Employee" className="input" value={id} onChange={e => setParams({ employee: e.target.value })}>
        <option value="">Select an employee</option>{employees.map(e => <option key={e.id} value={e.id}>{e.name} ({e.employee_id})</option>)}</select>
      <input aria-label="Review month" className="input" type="month" max={monthNow()} value={month} onChange={e => setMonth(e.target.value)} />
      {id && month && <Form key={id + month} {...{ id, month, existing, reload, toast }} />}
    </div>
    <div><h2 className="mb-2 font-semibold">Previous reviews</h2>{id ? <Timeline reviews={history} /> : <p className="text-sm text-slate-500">Select an employee to see their history.</p>}</div>
  </div></>
}
function Form({ id, month, existing, reload, toast }) {
  const [f, setF] = useState(blank), [editing, setEditing] = useState(false), [ai, setAi] = useState(null), [busy, setBusy] = useState('')
  if (existing && !editing) return <div className="rounded-lg bg-amber-50 p-3 text-sm">A review for this month already exists.
    <button className="btn2 mt-2" onClick={() => { setF(existing); setEditing(true) }}>Edit existing review</button></div>
  const scored = DIMS.every(([k]) => f[k])
  const run = async (name, fn) => { setBusy(name); try { await fn() } catch (e) { toast(e.message, true) } setBusy('') }
  const save = () => run('save', async () => {
    await api('save', { id: editing ? existing.id : null, employee_id: id, review_month: month + '-01', output_quality: f.output_quality, attendance: f.attendance, teamwork: f.teamwork, comment: f.comment.trim() })
    await reload(); setEditing(false); setF(blank); setAi(null); toast('Review saved')
  })
  return <div className="space-y-4">
    {DIMS.map(([k, label]) => <div key={k} className="flex items-center justify-between gap-2 rounded-xl bg-slate-50 p-3 text-sm font-semibold">{label}
      <div className="flex gap-1">{[1, 2, 3, 4, 5].map(n => <button key={n} aria-pressed={f[k] === n} onClick={() => { setF({ ...f, [k]: n }); setAi(null) }}
        className={`size-9 rounded-lg border cursor-pointer ${f[k] === n ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-300 hover:bg-indigo-50'}`}>{n}</button>)}</div></div>)}
    <p className="text-sm">Overall: <b>{scored ? (DIMS.reduce((s, [k]) => s + f[k], 0) / 3).toFixed(2) : '—'}</b></p>
    <textarea aria-label="Comment" className="input" rows="5" maxLength="2000" placeholder="What happened this month? Give examples (at least 20 characters)." value={f.comment} onChange={e => setF({ ...f, comment: e.target.value })} />
    <div className="flex flex-wrap gap-2">
      <button className="btn2" disabled={!scored || f.comment.trim().length < 20 || !!busy} onClick={() => run('ai', async () => setAi(await api('improve', f)))}><Sparkles size={16} />{busy === 'ai' ? 'Thinking…' : 'Improve with AI'}</button>
      <button className="btn" disabled={!scored || f.comment.trim().length < 20 || !!busy} onClick={save}>{busy === 'save' ? 'Saving…' : editing ? 'Update review' : 'Submit review'}</button>
    </div>
    {ai && <div className="space-y-2 rounded-xl bg-violet-50 p-3 text-sm">
      {ai.mismatch && <p className="font-medium text-amber-800">Check your scores: {ai.mismatch}</p>}
      <p>{ai.suggestion}</p>
      <button className="btn2" onClick={() => { setF({ ...f, comment: ai.suggestion }); setAi(null) }}>Use as editable draft</button></div>}
  </div>
}
