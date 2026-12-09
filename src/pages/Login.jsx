import { useState } from 'react'
import { UserCog, UserRound, Mail, Lock, Eye, EyeOff, LoaderCircle, CircleCheck, ChartColumn, MessageSquareText, Sparkles, ShieldCheck } from 'lucide-react'
import { api } from '../services/supabase'

const ROLES = {
  manager: { label: 'Manager', icon: UserCog, text: 'Manage employee performance and submit monthly reviews.', email: 'manager@crystal.com', password: 'manager123' },
  employee: { label: 'Employee', icon: UserRound, text: 'View your performance history and manager feedback.', email: 'employee@crystal.com', password: 'employee123' },
}
const FEATURES = [[ChartColumn, 'Monthly Performance Tracking'], [MessageSquareText, 'Employee Feedback & Growth'], [Sparkles, 'AI-Powered Performance Insights']]

// Crystal outline holding a three-person team
const Logo = () => <svg viewBox="0 0 40 40" className="size-10 shrink-0" aria-hidden="true">
  <path d="M20 2 36 11v18L20 38 4 29V11Z" fill="#4776A5" />
  <g fill="#fff"><circle cx="20" cy="14" r="4" /><path d="M13 29c0-10 14-10 14 0Z" /><circle cx="11" cy="19" r="2.5" /><circle cx="29" cy="19" r="2.5" /></g>
</svg>

// Team reviewing a progress chart
const Art = () => <svg viewBox="0 0 360 130" className="w-full max-w-sm" aria-hidden="true">
  <rect x="100" y="4" width="160" height="92" rx="6" fill="#EAF1F8" />
  {[28, 42, 38, 62].map((h, i) => <rect key={i} x={118 + i * 34} y={84 - h} width="20" height={h} rx="2" fill={i === 3 ? '#39876D' : '#4776A5'} />)}
  {[[45, '#8fb0d1'], [300, '#b8cce0'], [335, '#6f96bd']].map(([x, c]) => <g key={x} fill={c}><circle cx={x} cy="66" r="12" /><path d={`M${x - 20} 120c0-52 40-52 40 0Z`} /></g>)}
  <path d="M5 121h350" stroke="#8fb0d1" />
</svg>

export default function Login({ login }) {
  const [role, setRole] = useState('manager'), [f, setF] = useState({ email: '', password: '' })
  const [show, setShow] = useState(false), [error, setError] = useState(''), [state, setState] = useState('')
  const pick = r => { setRole(r); setF({ email: '', password: '' }); setError('') }
  const submit = async e => {
    e.preventDefault(); setState('busy'); setError('')
    try {
      const user = await api('login', f)
      if (user.role !== role) throw new Error(`This is ${user.role === 'manager' ? 'a manager' : 'an employee'} account. Select ${ROLES[user.role].label} to continue.`)
      setState('done'); setTimeout(() => login(user), 600)
    } catch (err) { setError(err.message); setState('') }
  }
  const field = 'h-12 w-full rounded-md border border-slate-300 bg-white pr-12 pl-10 text-base sm:text-sm focus:border-[#4776A5] focus:ring-3 focus:ring-[#EAF1F8] focus:outline-none'
  return <div className="grid min-h-screen content-start bg-[#F4F6F9] text-[#263445] lg:grid-cols-[1.1fr_1fr] lg:content-stretch">
    <section className="flex flex-col gap-6 bg-[#17283B] p-6 text-white lg:justify-between lg:p-12">
      <div className="flex items-center gap-3"><Logo /><span className="text-lg font-semibold">Crystal People Lite</span></div>
      <div className="max-w-lg space-y-4">
        <h1 className="text-xl font-semibold lg:text-3xl lg:leading-snug">Better People. Better Performance. Better Growth.</h1>
        <p className="hidden text-sm leading-relaxed text-slate-300 sm:block">A smart employee performance management platform that simplifies monthly check-ins and tracks progress. Managers score Output Quality, Attendance and Teamwork; employees see their history and feedback in one place.</p>
        <ul className="hidden space-y-3 text-sm sm:block">{FEATURES.map(([Icon, t]) => <li key={t} className="flex items-center gap-3"><span className="rounded-md bg-white/10 p-2"><Icon size={16} /></span>{t}</li>)}</ul>
      </div>
      <div className="hidden space-y-4 lg:block"><Art /><p className="text-xs text-slate-400">A smarter way to manage people and performance.</p></div>
    </section>

    <main className="flex items-center justify-center p-4 sm:p-8">
      <form onSubmit={submit} className="w-full max-w-md space-y-5 rounded-lg border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div><h2 className="text-2xl font-semibold">Welcome Back</h2><p className="mt-1 text-sm text-slate-500">Sign in to continue to your workspace.</p></div>
        <fieldset className="grid grid-cols-2 gap-3"><legend className="sr-only">Sign in as</legend>
          {Object.entries(ROLES).map(([key, r]) => <button type="button" key={key} aria-pressed={role === key} disabled={!!state} onClick={() => pick(key)}
            className={`cursor-pointer rounded-md border p-3 text-left transition-colors ${role === key ? 'border-[#4776A5] bg-[#EAF1F8] ring-1 ring-[#4776A5]' : 'border-slate-200 hover:border-slate-400'}`}>
            <r.icon size={20} className="text-[#4776A5]" /><span className="mt-2 block text-sm font-semibold">{r.label} Login</span><span className="mt-1 block text-xs text-slate-500">{r.text}</span></button>)}
        </fieldset>
        <label className="block text-sm font-medium">Email
          <span className="relative mt-1 block"><Mail size={16} className="absolute top-4 left-3.5 text-slate-400" />
            <input className={field} type="email" autoComplete="username" placeholder="name@crystal.com" required value={f.email} onChange={e => setF({ ...f, email: e.target.value })} /></span></label>
        <div><label htmlFor="password" className="text-sm font-medium">Password</label>
          <div className="relative mt-1"><Lock size={16} className="absolute top-4 left-3.5 text-slate-400" />
            <input id="password" className={field} type={show ? 'text' : 'password'} autoComplete="current-password" required value={f.password} onChange={e => setF({ ...f, password: e.target.value })} />
            <button type="button" aria-label={show ? 'Hide password' : 'Show password'} onClick={() => setShow(!show)} className="absolute top-0 right-0 grid size-12 cursor-pointer place-items-center text-slate-500">{show ? <EyeOff size={17} /> : <Eye size={17} />}</button></div></div>
        {error && <p role="alert" className="rounded-md bg-red-50 p-3 text-sm text-red-700">{error}</p>}
        {state === 'done' && <p role="status" className="flex items-center gap-2 text-sm text-[#39876D]"><CircleCheck size={16} />Signed in. Opening your dashboard…</p>}
        <button disabled={!!state} className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[#4776A5] text-sm font-semibold text-white transition-colors hover:bg-[#3a638c] disabled:opacity-60">
          {state === 'busy' && <LoaderCircle size={16} className="animate-spin" />}{state === 'busy' ? 'Signing in…' : 'Sign In'}</button>
        <button type="button" disabled={!!state} onClick={() => { setF({ email: ROLES[role].email, password: ROLES[role].password }); setError('') }}
          className="h-11 w-full cursor-pointer rounded-md border border-slate-300 text-sm font-medium hover:bg-slate-50">Try Demo Account ({ROLES[role].label})</button>
        <p className="flex items-center justify-center gap-2 text-xs text-slate-500"><ShieldCheck size={14} />Prototype login with demo data</p>
      </form>
    </main>
  </div>
}
