export const monthNow = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}` }
export const fmt = m => new Date(m + 'T00:00').toLocaleDateString('en', { month: 'short', year: 'numeric' })
export const DIMS = [['output_quality', 'Output Quality'], ['attendance', 'Attendance'], ['teamwork', 'Teamwork']]
