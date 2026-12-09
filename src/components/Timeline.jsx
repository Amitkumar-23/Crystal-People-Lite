import { fmt, DIMS } from '../services/format'
export default function Timeline({ reviews }) {
  if (!reviews.length) return <p className="card text-slate-500">No reviews yet.</p>
  return <ol className="ml-2 space-y-4 border-l-2 border-indigo-100 pl-6">{[...reviews].reverse().map(r => <li key={r.id} className="card relative before:absolute before:top-7 before:-left-[33px] before:size-4 before:rounded-full before:border-4 before:border-white before:bg-indigo-600">
    <div className="flex justify-between font-semibold"><span>{fmt(r.review_month)}</span><span className="rounded-full bg-indigo-50 px-3 py-1 text-sm text-indigo-700">{r.overall_score} / 5</span></div>
    <p className="my-1 text-xs text-slate-500">{DIMS.map(([k, l]) => `${l}: ${r[k]}`).join(', ')}. By {r.manager_name}</p>
    <p className="mt-3 rounded-xl bg-slate-50 p-3 text-sm leading-relaxed break-words">{r.comment}</p></li>)}</ol>
}
