import { gatePassRequests, cancelGatePassRequest } from '../../api/mockData'
import { useAuth } from '../../auth/AuthContext'
import PassCard from '../../components/PassCard'

export default function MyPasses({ refreshKey, onChange }) {
  const { user } = useAuth()
  const myRequests = gatePassRequests.filter(r => r.student_id === user.id)

  const handleCancel = (requestId) => {
    cancelGatePassRequest(requestId)
    onChange?.()
  }

  return (
    <div>
      <p className="mono-label text-xs text-slate-dim uppercase mb-1">History</p>
      <h2 className="text-xl text-slate-light font-medium mb-6">My gate passes</h2>

      {myRequests.length === 0 ? (
        <div className="glass rounded-lg p-8 text-center">
          <p className="text-slate-mid text-sm">No requests yet — apply for your first gate pass.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {myRequests.map(req => (
            <PassCard key={req.request_id} request={req} onCancel={handleCancel} />
          ))}
        </div>
      )}
    </div>
  )
}
