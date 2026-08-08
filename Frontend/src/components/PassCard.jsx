import StatusBadge from './StatusBadge'
import { getLeaveTypeById } from '../api/mockData'

export default function PassCard({ request, onCancel }) {
  const leaveType = getLeaveTypeById(request.leave_type_id)

  return (
    <div className="glass rounded-lg p-5 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-24 h-24 bg-amber/5 rounded-full blur-2xl" />

      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="mono-label text-[0.65rem] text-slate-dim uppercase">Request #{request.request_id}</p>
          <p className="text-slate-light font-medium mt-0.5">{leaveType?.type_name}</p>
        </div>
        <StatusBadge status={request.status} />
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm mb-4">
        <div>
          <p className="text-slate-dim text-xs mono-label uppercase">Destination</p>
          <p className="text-slate-light">{request.destination}</p>
        </div>
        <div>
          <p className="text-slate-dim text-xs mono-label uppercase">Reason</p>
          <p className="text-slate-light">{request.reason}</p>
        </div>
        <div>
          <p className="text-slate-dim text-xs mono-label uppercase">Out</p>
          <p className="text-slate-mid mono-label text-xs">{request.expected_out_datetime}</p>
        </div>
        <div>
          <p className="text-slate-dim text-xs mono-label uppercase">Return by</p>
          <p className="text-slate-mid mono-label text-xs">{request.expected_return_datetime}</p>
        </div>
      </div>

      {request.status === 'Pending' && onCancel && (
        <button
          onClick={() => onCancel(request.request_id)}
          className="text-xs mono-label uppercase text-coral hover:text-coral/80 border border-coral/30 hover:border-coral/60 rounded px-3 py-1.5 transition-colors"
        >
          Cancel request
        </button>
      )}
    </div>
  )
}
