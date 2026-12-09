import { useCallback, useEffect, useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { api, session } from './services/supabase'
import Layout from './components/Layout'
import Login from './pages/Login'
import Manager, { Employees, Reports } from './pages/ManagerDashboard'
import Reviews from './pages/Reviews'
import Employee, { History } from './pages/EmployeeDashboard'

function Area({ user, logout, toast }) {
  const [data, setData] = useState(null), [error, setError] = useState('')
  const load = useCallback(() => api('data').then(d => { setData(d); setError('') }).catch(e => setError(e.message)), [])
  useEffect(() => { load() }, [load])
  const props = { ...data, reload: load, toast }
  return <Layout user={user} logout={logout}>
    {error ? <div className="card text-red-700">{error} <button className="btn2 ml-3" onClick={load}>Retry</button></div>
      : !data ? <div role="status" aria-label="Loading" className="animate-pulse space-y-4"><div className="h-8 w-48 rounded bg-slate-200" /><div className="h-28 rounded-lg bg-slate-200" /><div className="h-64 rounded-lg bg-slate-200" /></div>
      : <Routes>{user.role === 'manager'
        ? <><Route index element={<Manager {...props} />} /><Route path="employees" element={<Employees {...props} />} /><Route path="reports" element={<Reports {...props} />} /><Route path="reviews" element={<Reviews {...props} />} /></>
        : <><Route index element={<Employee {...props} />} /><Route path="history" element={<History {...props} />} /></>}
        <Route path="*" element={<Navigate to={'/' + user.role} replace />} /></Routes>}
  </Layout>
}

export default function App() {
  const [user, setUser] = useState(session), [msg, setMsg] = useState(null)
  const toast = (text, bad) => { setMsg({ text, bad }); setTimeout(() => setMsg(null), 4000) }
  const login = u => { localStorage.setItem('cp_session', JSON.stringify(u)); setUser(u) }
  const logout = () => { localStorage.removeItem('cp_session'); setUser(null) }
  return <>
    <Routes>
      <Route path="/login" element={user ? <Navigate to={'/' + user.role} replace /> : <Login login={login} />} />
      {['manager', 'employee'].map(r => <Route key={r} path={`/${r}/*`} element={user?.role === r
        ? <Area key={r} user={user} logout={logout} toast={toast} /> : <Navigate to={user ? '/' + user.role : '/login'} replace />} />)}
      <Route path="*" element={<Navigate to={user ? '/' + user.role : '/login'} replace />} />
    </Routes>
    {msg && <div role="status" className={`fixed right-4 bottom-4 z-50 rounded-xl px-4 py-3 text-sm text-white shadow-lg ${msg.bad ? 'bg-red-600' : 'bg-slate-900'}`}>{msg.text}</div>}
  </>
}
