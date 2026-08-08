const STYLES = {
  Pending: 'text-amber',
  Approved: 'text-cyan',
  Completed: 'text-cyan',
  Rejected: 'text-coral',
  Cancelled: 'text-slate-mid',
  Overdue: 'text-coral',
}

export default function StatusBadge({ status }) {
  return <span className={`stamp ${STYLES[status] ?? 'text-slate-mid'}`}>{status}</span>
}
