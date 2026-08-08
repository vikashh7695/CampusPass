import { useAuth } from '../auth/AuthContext'
import { useNavigate } from 'react-router-dom'

const ROLE_LABEL = {
  student: 'Student',
  warden: 'Warden',
  manager: 'Hostel Manager',
  security: 'Security',
  admin: 'Admin',
}

export default function Navbar({ tabs = [], activeTab, onTabChange }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  return (
    <header className="border-b border-edge">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded border border-amber/40 flex items-center justify-center">
            <span className="mono-label text-amber text-sm font-bold">GP</span>
          </div>
          <div>
            <p className="mono-label text-xs uppercase tracking-wider text-slate-dim">Campus Pass</p>
            <p className="text-sm text-slate-light -mt-0.5">{ROLE_LABEL[user?.role]} console</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="text-sm text-slate-light">{user?.name}</p>
            <p className="mono-label text-[0.65rem] text-slate-dim uppercase">{ROLE_LABEL[user?.role]}</p>
          </div>
          <button
            onClick={() => { logout(); navigate('/') }}
            className="mono-label text-xs uppercase text-slate-mid hover:text-coral border border-edge hover:border-coral/40 rounded px-3 py-1.5 transition-colors"
          >
            Log out
          </button>
        </div>
      </div>

      {tabs.length > 0 && (
        <div className="max-w-5xl mx-auto px-6 flex gap-1 -mb-px">
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => onTabChange(tab.key)}
              className={`mono-label text-xs uppercase px-4 py-2.5 border-b-2 transition-colors ${
                activeTab === tab.key
                  ? 'border-amber text-amber'
                  : 'border-transparent text-slate-mid hover:text-slate-light'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      )}
    </header>
  )
}
