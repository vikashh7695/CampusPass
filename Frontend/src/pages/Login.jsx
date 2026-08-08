import { useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'

const ROLES = [
  { key: 'student', label: 'Student', desc: 'Apply for and track gate passes', path: '/student' },
  { key: 'warden', label: 'Warden', desc: 'Review and decide on requests', path: '/warden' },
  { key: 'manager', label: 'Hostel Manager', desc: 'Oversee your hostel category', path: '/manager' },
  { key: 'security', label: 'Security', desc: 'Scan exits and entries at the gate', path: '/security' },
  { key: 'admin', label: 'Admin', desc: 'Manage hostels, staff, and rules', path: '/admin' },
]

export default function Login() {
  const { loginAs } = useAuth()
  const navigate = useNavigate()

  const handleSelect = (role) => {
    loginAs(role.key)
    navigate(role.path)
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6">
      <div className="mb-10 text-center">
        <div className="inline-flex items-center gap-2 mb-4">
          <div className="w-10 h-10 rounded border border-amber/40 flex items-center justify-center">
            <span className="mono-label text-amber font-bold">GP</span>
          </div>
        </div>
        <h1 className="mono-label text-2xl md:text-3xl text-slate-light uppercase tracking-wide">
          Campus Pass
        </h1>
        <p className="text-slate-mid mt-2 text-sm">
          Hostel Gate Pass Management System — Rajalakshmi Engineering College
        </p>
      </div>

      <div className="w-full max-w-2xl grid sm:grid-cols-2 gap-3">
        {ROLES.map((role, i) => (
          <button
            key={role.key}
            onClick={() => handleSelect(role)}
            className={`glass rounded-lg p-5 text-left hover:border-amber/40 transition-colors group ${
              i === 4 ? 'sm:col-span-2' : ''
            }`}
          >
            <p className="mono-label text-[0.65rem] text-slate-dim uppercase mb-2">
              {String(i + 1).padStart(2, '0')} / Sign in as
            </p>
            <p className="text-slate-light font-medium group-hover:text-amber transition-colors">
              {role.label}
            </p>
            <p className="text-slate-mid text-sm mt-1">{role.desc}</p>
          </button>
        ))}
      </div>

      <p className="mono-label text-[0.65rem] text-slate-dim uppercase mt-10">
        Demo login — no password required in this build
      </p>
    </div>
  )
}
