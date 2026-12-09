import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Users, ClipboardCheck, ChartColumn, MessageSquareText, LogOut, Gem, Menu, X, PanelLeft } from 'lucide-react'
import { Avatar } from './ui'
export default function Layout({ user, logout, children }) {
  const [open, setOpen] = useState(false), [small, setSmall] = useState(false)
  const links = user.role === 'manager'
    ? [['/manager', 'Dashboard', LayoutDashboard], ['/manager/employees', 'Employees', Users], ['/manager/reviews', 'Performance reviews', ClipboardCheck], ['/manager/reports', 'Reports', ChartColumn]]
    : [['/employee', 'Dashboard', LayoutDashboard], ['/employee/history', 'Feedback history', MessageSquareText]]
  const hide = small ? 'md:hidden' : ''
  return <div className="min-h-screen md:flex">
    {open && <div className="fixed inset-0 z-20 bg-slate-900/40 md:hidden" onClick={() => setOpen(false)} />}
    <aside className={`fixed inset-y-0 left-0 z-30 flex w-60 flex-col bg-slate-900 p-3 text-slate-300 transition-all md:sticky md:top-0 md:h-screen md:shrink-0 md:translate-x-0 ${open ? '' : 'invisible -translate-x-full md:visible'} ${small ? 'md:w-16' : ''}`}>
      <div className="flex h-10 items-center gap-2 px-2 font-semibold text-white"><Gem size={20} className="shrink-0 text-violet-400" /><span className={hide}>Crystal People</span>
        <button aria-label="Close menu" className="ml-auto md:hidden" onClick={() => setOpen(false)}><X size={18} /></button></div>
      <nav className="mt-4 space-y-1">{links.map(([to, label, Icon]) =>
        <NavLink end key={to} to={to} title={label} aria-label={label} onClick={() => setOpen(false)} className={({ isActive }) => `flex items-center gap-3 rounded-md px-2.5 py-2 text-sm font-medium ${isActive ? 'bg-slate-700 text-white' : 'hover:bg-slate-800 hover:text-white'}`}><Icon size={18} className="shrink-0" /><span className={hide}>{label}</span></NavLink>)}</nav>
      <div className="mt-auto space-y-2 border-t border-slate-700 pt-3">
        <div className="flex items-center gap-2 px-1"><Avatar name={user.name} /><div className={hide}><p className="text-sm text-white">{user.name}</p><p className="text-xs capitalize">{user.role}</p></div></div>
        <button title="Log out" aria-label="Log out" className="flex w-full cursor-pointer items-center gap-3 rounded-md px-2.5 py-2 text-sm hover:bg-slate-800" onClick={logout}><LogOut size={18} /><span className={hide}>Log out</span></button>
      </div>
    </aside>
    <div className="min-w-0 flex-1">
      <header className="sticky top-0 z-10 flex h-14 items-center gap-3 border-b border-slate-200 bg-white px-4">
        <button aria-label="Open menu" className="btn2 !px-2 md:!hidden" onClick={() => setOpen(true)}><Menu size={18} /></button>
        <button aria-label="Collapse sidebar" title="Collapse sidebar" className="btn2 !hidden !px-2 md:!inline-flex" onClick={() => setSmall(!small)}><PanelLeft size={18} /></button>
        <p className="text-sm text-slate-500">Performance management</p>
        <span className="ml-auto rounded border border-slate-200 px-2 py-0.5 text-xs text-slate-500">Demo data</span>
      </header>
      <main className="mx-auto max-w-6xl space-y-5 p-4 md:p-6">{children}</main>
    </div>
  </div>
}
