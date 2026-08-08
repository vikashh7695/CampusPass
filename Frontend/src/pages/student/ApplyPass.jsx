import { useState } from 'react'
import { leaveTypes, createGatePassRequest } from '../../api/mockData'
import { useAuth } from '../../auth/AuthContext'

export default function ApplyPass({ onSubmitted }) {
  const { user } = useAuth()
  const [form, setForm] = useState({
    leave_type_id: leaveTypes[0].leave_type_id,
    destination: '',
    reason: '',
    expected_out_datetime: '',
    expected_return_datetime: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const update = (key, value) => setForm(f => ({ ...f, [key]: value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    createGatePassRequest({
      student_id: user.id,
      leave_type_id: Number(form.leave_type_id),
      destination: form.destination,
      reason: form.reason,
      expected_out_datetime: form.expected_out_datetime.replace('T', ' '),
      expected_return_datetime: form.expected_return_datetime.replace('T', ' '),
    })
    setSubmitted(true)
    setForm({ leave_type_id: leaveTypes[0].leave_type_id, destination: '', reason: '', expected_out_datetime: '', expected_return_datetime: '' })
    onSubmitted?.()
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <div className="max-w-lg">
      <p className="mono-label text-xs text-slate-dim uppercase mb-1">New request</p>
      <h2 className="text-xl text-slate-light font-medium mb-6">Apply for a gate pass</h2>

      <form onSubmit={handleSubmit} className="glass rounded-lg p-6 space-y-5">
        <div>
          <label className="mono-label text-xs text-slate-dim uppercase block mb-2">Leave type</label>
          <select
            value={form.leave_type_id}
            onChange={e => update('leave_type_id', e.target.value)}
            className="w-full bg-ink border border-edge rounded px-3 py-2.5 text-slate-light focus:border-amber/50 outline-none"
          >
            {leaveTypes.map(lt => (
              <option key={lt.leave_type_id} value={lt.leave_type_id}>{lt.type_name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="mono-label text-xs text-slate-dim uppercase block mb-2">Destination</label>
          <input
            required
            value={form.destination}
            onChange={e => update('destination', e.target.value)}
            placeholder="e.g. Home, Chennai"
            className="w-full bg-ink border border-edge rounded px-3 py-2.5 text-slate-light placeholder:text-slate-dim focus:border-amber/50 outline-none"
          />
        </div>

        <div>
          <label className="mono-label text-xs text-slate-dim uppercase block mb-2">Reason</label>
          <input
            required
            value={form.reason}
            onChange={e => update('reason', e.target.value)}
            placeholder="e.g. Family function"
            className="w-full bg-ink border border-edge rounded px-3 py-2.5 text-slate-light placeholder:text-slate-dim focus:border-amber/50 outline-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="mono-label text-xs text-slate-dim uppercase block mb-2">Out time</label>
            <input
              required
              type="datetime-local"
              value={form.expected_out_datetime}
              onChange={e => update('expected_out_datetime', e.target.value)}
              className="w-full bg-ink border border-edge rounded px-3 py-2.5 text-slate-light focus:border-amber/50 outline-none"
            />
          </div>
          <div>
            <label className="mono-label text-xs text-slate-dim uppercase block mb-2">Return by</label>
            <input
              required
              type="datetime-local"
              value={form.expected_return_datetime}
              onChange={e => update('expected_return_datetime', e.target.value)}
              className="w-full bg-ink border border-edge rounded px-3 py-2.5 text-slate-light focus:border-amber/50 outline-none"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-amber/10 border border-amber/40 hover:bg-amber/20 text-amber mono-label text-xs uppercase tracking-wider rounded py-3 transition-colors"
        >
          Submit request
        </button>

        {submitted && (
          <p className="text-cyan text-sm text-center mono-label">✓ Request submitted — awaiting warden approval</p>
        )}
      </form>
    </div>
  )
}
