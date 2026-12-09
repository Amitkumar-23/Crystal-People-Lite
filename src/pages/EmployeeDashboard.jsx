import { useState } from 'react'
import { Sparkles, Star, TrendingUp } from 'lucide-react'
import { PageHead, Stat } from '../components/ui'
import { api } from '../services/supabase'
import { DIMS } from '../services/format'
import PerformanceChart from '../components/PerformanceChart'
import Timeline from '../components/Timeline'
export const History = ({ reviews }) => <Timeline reviews={reviews} />
export default function Employee({ reviews }) {
  const [ai, setAi] = useState(null), [busy, setBusy] = useState(false), [error, setError] = useState('')
  const last = reviews.at(-1), prev = reviews.at(-2)
  if (!last) return <p className="card text-slate-500">No reviews yet. Your scores appear after your manager submits one.</p>
  const diff = prev ? last.overall_score - prev.overall_score : 0
  const run = async () => { setBusy(true); setError(''); try { setAi(await api('insights')) } catch (e) { setError(e.message) } setBusy(false) }
  return <>
    <PageHead title="My performance" sub="Your latest scores, feedback and progress" />
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
      <Stat label="Latest overall" value={last.overall_score} max={5} icon={Star} />
      {DIMS.map(([k, l]) => <Stat key={k} label={l} value={last[k]} max={5} />)}
      <Stat label="Trend" value={!prev ? 'New' : diff > 0 ? 'Up' : diff < 0 ? 'Down' : 'Steady'} icon={TrendingUp} />
    </div>
    <section className="card space-y-4 !border-violet-200 !bg-gradient-to-br from-violet-50 to-white">
      <div className="flex flex-wrap items-center justify-between gap-2"><h2 className="font-semibold">AI performance insights</h2>
        <button className="btn" onClick={run} disabled={busy}><Sparkles size={16} />{busy ? 'Analysing…' : ai ? 'Refresh insights' : 'Analyse last 3 reviews'}</button></div>
      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
      {ai && <div className="space-y-2 text-sm">
        <p>{ai.summary}</p>
        <p><b>Strongest:</b> {ai.strongest}. <b>Weakest:</b> {ai.weakest}. <b>Trend:</b> {ai.trend}.</p>
        <p><b>Areas to improve:</b> {ai.areas}</p>
        <ol className="list-decimal pl-5">{ai.recommendations.map(x => <li key={x}>{x}</li>)}</ol>
        <p className="text-xs text-slate-500">AI-generated from {ai.count} review(s). Check it against your manager’s feedback.</p></div>}
    </section>
    <PerformanceChart reviews={reviews} />
  </>
}
