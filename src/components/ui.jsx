export const Avatar = ({ name = '' }) => <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-slate-200 text-xs font-semibold text-slate-700">{name.split(' ').map(w => w[0]).slice(0, 2).join('')}</span>
export const PageHead = ({ title, sub, children }) => <div className="flex flex-wrap items-end justify-between gap-3"><div><h1 className="text-xl font-semibold text-slate-900">{title}</h1><p className="mt-1 text-sm text-slate-500">{sub}</p></div>{children}</div>
export const Stat = ({ label, value, icon: Icon, max }) => <div className="card">
  <div className="flex items-center justify-between gap-2 text-slate-500"><p className="text-sm">{label}</p>{Icon && <Icon size={16} />}</div>
  <p className="mt-2 text-2xl font-semibold text-slate-900 tabular-nums">{value}</p>
  {max && <div className="mt-3 h-1 rounded bg-slate-100"><div className="h-full rounded bg-indigo-600" style={{ width: `${(value / max) * 100}%` }} /></div>}
</div>
